import { Types } from "mongoose";
import { AppError } from "@/shared/errors";
import { checkoutService } from "../checkout/checkout.service";
import { DefaultPaymentGatewayProvider } from "./default-payment-gateway";
import { PaymentModel, type PaymentDocument } from "./payment.model";
import type { PaymentGatewayProvider } from "./payment-gateway.interface";
import type {
  CreateCardPaymentInput,
  CreatePixPaymentInput,
  PaymentDTO,
} from "./payment.types";

export class PaymentService {
  constructor(
    private readonly gateway: PaymentGatewayProvider = new DefaultPaymentGatewayProvider(),
  ) {}

  private toDTO(doc: PaymentDocument): PaymentDTO {
    return {
      id: doc._id.toString(),
      userId: doc.userId ? doc.userId.toString() : null,
      customerName: doc.customerName,
      customerEmail: doc.customerEmail,
      customerCpf: doc.customerCpf,
      amount: doc.amount,
      method: doc.method,
      status: doc.status,
      gateway: doc.gateway,
      gatewayPaymentId: doc.gatewayPaymentId,
      idempotencyKey: doc.idempotencyKey ?? undefined,
      pixDetails: doc.pixDetails
        ? {
            qrCode: doc.pixDetails.qrCode,
            qrCodeText: doc.pixDetails.qrCodeText,
            expiresAt: doc.pixDetails.expiresAt.toISOString(),
          }
        : undefined,
      cardDetails: doc.cardDetails
        ? {
            last4: doc.cardDetails.last4,
            brand: doc.cardDetails.brand,
            installments: doc.cardDetails.installments,
          }
        : undefined,
      statusHistory: doc.statusHistory.map((h) => ({
        fromStatus: h.fromStatus,
        toStatus: h.toStatus,
        reason: h.reason,
        timestamp: h.timestamp.toISOString(),
      })),
      createdAt: doc.createdAt.toISOString(),
      updatedAt: doc.updatedAt.toISOString(),
    };
  }

  async createPixPayment(
    userId: string | Types.ObjectId | undefined,
    input: CreatePixPaymentInput,
  ): Promise<PaymentDTO> {
    // 1. Idempotência: verificar se já existe cobrança com a mesma chave
    if (input.idempotencyKey) {
      const existing = await PaymentModel.findOne({ idempotencyKey: input.idempotencyKey });
      if (existing) {
        return this.toDTO(existing);
      }
    }

    // 2. Revalidação rigorosa de itens, estoque e valores via CheckoutService
    const summary = await checkoutService.getCheckoutSummary(userId, {
      addressId: input.addressId,
      zipCode: input.zipCode,
      shippingOptionId: input.shippingOptionId,
      items: input.items,
    });

    if (!summary.canProceedToPayment) {
      const msg =
        summary.validationErrors.length > 0
          ? summary.validationErrors.join("; ")
          : "Checkout com pendências ou estoque insuficiente.";
      throw new AppError("CHECKOUT_VALIDATION_FAILED", msg, 400);
    }

    const referenceId = new Types.ObjectId().toString();

    // 3. Gerar cobrança Pix no gateway
    const pixResult = await this.gateway.createPixCharge({
      amount: summary.total,
      customer: input.customer,
      referenceId,
    });

    const userObjectId = userId
      ? typeof userId === "string"
        ? new Types.ObjectId(userId)
        : userId
      : null;

    // 4. Salvar registro seguro de pagamento
    const payment = await PaymentModel.create({
      userId: userObjectId,
      customerName: input.customer.name,
      customerEmail: input.customer.email,
      customerCpf: input.customer.cpf,
      amount: summary.total,
      method: "PIX",
      status: "PENDING",
      gateway: this.gateway.providerName,
      gatewayPaymentId: pixResult.gatewayPaymentId,
      idempotencyKey: input.idempotencyKey || null,
      pixDetails: {
        qrCode: pixResult.qrCode,
        qrCodeText: pixResult.qrCodeText,
        expiresAt: pixResult.expiresAt,
      },
      statusHistory: [
        {
          fromStatus: null,
          toStatus: "PENDING",
          reason: "Cobrança Pix criada com sucesso",
          timestamp: new Date(),
        },
      ],
    });

    return this.toDTO(payment);
  }

  async createCardPayment(
    userId: string | Types.ObjectId | undefined,
    input: CreateCardPaymentInput,
  ): Promise<PaymentDTO> {
    // 1. Idempotência: verificar se já existe cobrança com a mesma chave
    if (input.idempotencyKey) {
      const existing = await PaymentModel.findOne({ idempotencyKey: input.idempotencyKey });
      if (existing) {
        return this.toDTO(existing);
      }
    }

    // 2. Revalidação rigorosa de itens, estoque e valores via CheckoutService
    const summary = await checkoutService.getCheckoutSummary(userId, {
      addressId: input.addressId,
      zipCode: input.zipCode,
      shippingOptionId: input.shippingOptionId,
      items: input.items,
    });

    if (!summary.canProceedToPayment) {
      const msg =
        summary.validationErrors.length > 0
          ? summary.validationErrors.join("; ")
          : "Checkout com pendências ou estoque insuficiente.";
      throw new AppError("CHECKOUT_VALIDATION_FAILED", msg, 400);
    }

    const referenceId = new Types.ObjectId().toString();

    // 3. Processar cartão no gateway
    const cardResult = await this.gateway.createCardCharge({
      amount: summary.total,
      customer: input.customer,
      referenceId,
      card: input.card,
    });

    const userObjectId = userId
      ? typeof userId === "string"
        ? new Types.ObjectId(userId)
        : userId
      : null;

    // 4. Salvar registro seguro de pagamento (sem armazenar CVV ou número completo)
    const payment = await PaymentModel.create({
      userId: userObjectId,
      customerName: input.customer.name,
      customerEmail: input.customer.email,
      customerCpf: input.customer.cpf,
      amount: summary.total,
      method: "CREDIT_CARD",
      status: cardResult.status,
      gateway: this.gateway.providerName,
      gatewayPaymentId: cardResult.gatewayPaymentId,
      idempotencyKey: input.idempotencyKey || null,
      cardDetails: {
        last4: cardResult.last4,
        brand: cardResult.brand,
        installments: cardResult.installments,
      },
      statusHistory: [
        {
          fromStatus: null,
          toStatus: cardResult.status,
          reason:
            cardResult.status === "APPROVED"
              ? "Transação aprovada pela operadora"
              : "Transação recusada pela operadora",
          timestamp: new Date(),
        },
      ],
    });

    return this.toDTO(payment);
  }

  async getPaymentById(
    paymentId: string,
    currentUserId?: string | Types.ObjectId,
  ): Promise<PaymentDTO> {
    if (!Types.ObjectId.isValid(paymentId)) {
      throw new AppError("NOT_FOUND", "Pagamento não encontrado.", 404);
    }

    const payment = await PaymentModel.findById(paymentId);
    if (!payment) {
      throw new AppError("NOT_FOUND", "Pagamento não encontrado.", 404);
    }

    // Se o pagamento pertencer a um usuário autenticado, assegura que apenas o dono acesse
    if (payment.userId && currentUserId) {
      const currentStr = currentUserId.toString();
      if (payment.userId.toString() !== currentStr) {
        throw new AppError("FORBIDDEN", "Acesso não autorizado a este pagamento.", 403);
      }
    }

    return this.toDTO(payment);
  }

  async processWebhook(
    headers: Record<string, string | string[] | undefined>,
    rawBody: string | Buffer,
    body: unknown,
  ): Promise<PaymentDTO> {
    // 1. Validar autenticidade da assinatura
    const isValid = this.gateway.verifyWebhookSignature(headers, rawBody);
    if (!isValid) {
      throw new AppError("INVALID_WEBHOOK_SIGNATURE", "Assinatura de webhook inválida.", 401);
    }

    // 2. Extrair dados do evento
    const event = this.gateway.parseWebhookEvent(body);
    if (!event) {
      throw new AppError("INVALID_WEBHOOK_PAYLOAD", "Payload de webhook não reconhecido.", 400);
    }

    // 3. Localizar pagamento correspondente
    const payment = await PaymentModel.findOne({ gatewayPaymentId: event.gatewayPaymentId });
    if (!payment) {
      throw new AppError("PAYMENT_NOT_FOUND", "Pagamento não encontrado para o evento informado.", 404);
    }

    // 4. Idempotência: se o status já é o mesmo, não duplicar histórico
    if (payment.status === event.status) {
      return this.toDTO(payment);
    }

    // Proteger transições inválidas (ex: se já estiver aprovado, só aceita estorno REFUNDED)
    if (payment.status === "APPROVED" && event.status !== "REFUNDED") {
      return this.toDTO(payment);
    }

    const previousStatus = payment.status;
    payment.status = event.status;
    payment.statusHistory.push({
      fromStatus: previousStatus,
      toStatus: event.status,
      reason: event.reason ?? "Atualização recebida via Webhook",
      timestamp: new Date(),
    });

    await payment.save();
    return this.toDTO(payment);
  }
}

export const paymentService = new PaymentService();
