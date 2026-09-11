import { api } from "@/lib/api";
import type { CartDTO } from "@/types/cart";

export const cartService = {
  async getCart(): Promise<CartDTO> {
    const response = await api.get<{ data: CartDTO }>("/cart");
    return response.data.data;
  },

  async addItem(productId: string, quantity: number): Promise<CartDTO> {
    const response = await api.post<{ data: CartDTO }>("/cart/items", { productId, quantity });
    return response.data.data;
  },

  async updateQuantity(productId: string, quantity: number): Promise<CartDTO> {
    const response = await api.patch<{ data: CartDTO }>(`/cart/items/${productId}`, { quantity });
    return response.data.data;
  },

  async removeItem(productId: string): Promise<CartDTO> {
    const response = await api.delete<{ data: CartDTO }>(`/cart/items/${productId}`);
    return response.data.data;
  },

  async clearCart(): Promise<CartDTO> {
    const response = await api.delete<{ data: CartDTO }>("/cart");
    return response.data.data;
  },

  async syncCart(items: { productId: string; quantity: number }[]): Promise<CartDTO> {
    const response = await api.post<{ data: CartDTO }>("/cart/sync", { items });
    return response.data.data;
  },
};
