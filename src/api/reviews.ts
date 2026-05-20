import { apiClient } from './client';
import { ReviewDTO } from '../types';

export async function addReview(productId: string, review: Partial<ReviewDTO>) {
  const response = await apiClient.post<ReviewDTO>(`/products/${productId}/reviews`, review);
  return response.data;
}
