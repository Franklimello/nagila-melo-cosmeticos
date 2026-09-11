import { api } from "@/lib/api";
import type {
  CreateCardPaymentInput,
  CreatePixPaymentInput,
  PaymentDTO,
} from "@/types/payment";

export const paymentService = {
  async createPix(input: CreatePixPaymentInput): Promise<PaymentDTO> {
    const response = await api.post<{ data: PaymentDTO }>("/payments/pix", input);
    return response.data.data;
  },

  async createCard(input: CreateCardPaymentInput): Promise<PaymentDTO> {
    const response = await api.post<{ data: PaymentDTO }>("/payments/card", input);
    return response.data.data;
  },

  async getById(id: string): Promise<PaymentDTO> {
    const response = await api.get<{ data: PaymentDTO }>(`/payments/${id}`);
    return response.data.data;
  },
};
