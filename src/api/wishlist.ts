import { apiClient } from './client';
import { WishlistRequestDTO, WishlistResponseDTO } from '../types';

export async function getWishlist() {
  const response = await apiClient.get<WishlistResponseDTO[]>('/wishlist');
  return response.data;
}

export async function addWishlistItem(payload: WishlistRequestDTO) {
  const response = await apiClient.post<WishlistResponseDTO>('/wishlist', payload);
  return response.data;
}

export async function removeWishlistItem(itemId: string) {
  const response = await apiClient.delete(`/wishlist/${itemId}`);
  return response.data;
}
