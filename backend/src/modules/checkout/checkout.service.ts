import { Types } from "mongoose";

import { addressRepository } from "@/modules/addresses/address.repository";
import { addressService } from "@/modules/addresses/address.service";
import { CartModel } from "@/modules/cart/cart.model";
import type { CheckoutSummaryInput } from "@/modules/checkout/checkout.schema";
import type { CheckoutItemDTO, CheckoutSummaryDTO } from "@/modules/checkout/checkout.types";
import { ProductModel, type ProductDocument } from "@/modules/products/product.model";
import { shippingService } from "@/modules/shipping/shipping.service";
import type { ShippingOption } from "@/modules/shipping/shipping.types";
import { AppError } from "@/shared/errors";

class CheckoutService {
  async getCheckoutSummary(
    userId?: string | Types.ObjectId,
    input: CheckoutSummaryInput = {},
  ): Promise<CheckoutSummaryDTO> {
    const userObjectId = userId
      ? typeof userId === "string"
        ? new Types.ObjectId(userId)
        : userId
      : null;

    // 1. Obter itens do checkout
    let rawItems: Array<{ productId: string; quantity: number }>;

    if (input.items && input.items.length > 0) {
      rawItems = input.items;
    } else if (userObjectId) {
      const cart = await CartModel.findOne({ userId: userObjectId });
      if (!cart || cart.items.length === 0) {
        throw new AppError("EMPTY_CART", "Sua sacola está vazia.", 400);
      }
      rawItems = cart.items.map((i) => ({
        productId: i.productId.toString(),
        quantity: i.quantity,
      }));
    } else {
      throw new AppError("EMPTY_CART", "Nenhum item informado para checkout.", 400);
    }

    // 2. Revalidar produtos e estoque em tempo real
    const productIds = rawItems.map((i) => new Types.ObjectId(i.productId));
    const products = await ProductModel.find({ _id: { $in: productIds } });
    const productMap = new Map<string, ProductDocument>();
    for (const prod of products) {
      productMap.set(prod._id.toString(), prod);
    }

    const validationErrors: string[] = [];
    const checkoutItems: CheckoutItemDTO[] = [];
    let subtotal = 0;

    for (const item of rawItems) {
      const product = productMap.get(item.productId);

      if (!product || !product.isActive) {
        validationErrors.push(
          `O produto "${product?.name ?? item.productId}" não está mais disponível.`,
        );
        checkoutItems.push({
          productId: item.productId,
          name: product?.name ?? "Produto indisponível",
          slug: product?.slug ?? "",
          sku: product?.sku ?? "",
          price: product?.price ?? 0,
          promotionalPrice: null,
          effectivePrice: 0,
          quantity: item.quantity,
          stock: product?.stock ?? 0,
          isAvailable: false,
          subtotal: 0,
          image: product?.images?.[0] ? { url: product.images[0].url, alt: product.images[0].alt } : null,
        });
        continue;
      }

      if (product.stock < item.quantity) {
        validationErrors.push(
          `Estoque insuficiente para "${product.name}". Disponível: ${product.stock}, solicitado: ${item.quantity}.`,
        );
      }

      const hasPromo =
        product.promotionalPrice !== null &&
        product.promotionalPrice !== undefined &&
        product.promotionalPrice < product.price;
      const effectivePrice = hasPromo ? (product.promotionalPrice as number) : product.price;
      const itemSubtotal = effectivePrice * item.quantity;
      const isAvailable = product.stock >= item.quantity;

      if (isAvailable) {
        subtotal += itemSubtotal;
      }

      checkoutItems.push({
        productId: item.productId,
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        price: product.price,
        promotionalPrice: hasPromo ? (product.promotionalPrice as number) : null,
        effectivePrice,
        quantity: item.quantity,
        stock: product.stock,
        isAvailable,
        subtotal: itemSubtotal,
        image: product.images?.[0] ? { url: product.images[0].url, alt: product.images[0].alt } : null,
      });
    }

    // 3. Resolução de endereço
    let selectedAddress = null;
    let destinationZip = input.zipCode ?? null;

    if (input.addressId && userObjectId) {
      const addressDoc = await addressRepository.findByIdForUser(
        input.addressId,
        userObjectId.toString(),
      );
      if (addressDoc) {
        selectedAddress = addressService.toDTO(addressDoc);
        destinationZip = addressDoc.zipCode;
      }
    } else if (userObjectId && !destinationZip) {
      // Usar o endereço padrão do usuário se nenhum foi especificado
      const addresses = await addressRepository.listByUser(userObjectId.toString());
      const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
      if (defaultAddress) {
        selectedAddress = addressService.toDTO(defaultAddress);
        destinationZip = defaultAddress.zipCode;
      }
    }

    // 4. Cálculo de frete
    let shippingOptions: ShippingOption[] = [];
    let selectedShipping: ShippingOption | null = null;
    let shippingPrice = 0;

    if (destinationZip) {
      shippingOptions = await shippingService.calculateRates({
        zipCode: destinationZip,
        subtotalCents: subtotal,
      });

      if (input.shippingOptionId) {
        selectedShipping =
          shippingOptions.find((opt) => opt.id === input.shippingOptionId) ?? null;
      }

      // Se nenhuma opção foi escolhida explicitamente, seleciona a primeira (mais econômica)
      if (!selectedShipping && shippingOptions.length > 0) {
        selectedShipping = shippingOptions[0]!;
      }

      if (selectedShipping) {
        shippingPrice = selectedShipping.price;
      }
    }

    // 5. Total financeiro final calculado pelo backend
    const total = subtotal + shippingPrice;
    const canProceedToPayment =
      checkoutItems.length > 0 &&
      validationErrors.length === 0 &&
      checkoutItems.every((item) => item.isAvailable) &&
      Boolean(selectedAddress || destinationZip) &&
      Boolean(selectedShipping);

    return {
      items: checkoutItems,
      address: selectedAddress,
      shippingOptions,
      selectedShipping,
      subtotal,
      shippingPrice,
      total,
      canProceedToPayment,
      validationErrors,
    };
  }
}

export const checkoutService = new CheckoutService();
