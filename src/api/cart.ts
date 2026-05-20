import { apiClient } from './client';
import { CartItemRequestDTO, CartItemResponseDTO } from '../types';

export async function getCart() {
  const response = await apiClient.get<CartItemResponseDTO[]>('/cart');
  return response.data;
}

export async function addCartItem(payload: CartItemRequestDTO) {
  const response = await apiClient.post<CartItemResponseDTO>('/cart', payload);
  return response.data;
}

export async function removeCartItem(itemId: string) {
  const response = await apiClient.delete(`/cart/${itemId}`);
  return response.data;
}

export async function clearCart() {
  const response = await apiClient.delete('/cart');
  return response.data;
}
