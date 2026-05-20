import { apiClient } from './client';
import { OrderRequestDTO, OrderResponseDTO } from '../types';

export async function checkout(payload: OrderRequestDTO) {
  const response = await apiClient.post<OrderResponseDTO>('/orders/checkout', payload);
  return response.data;
}

export async function getOrderHistory() {
  const response = await apiClient.get<OrderResponseDTO[]>('/orders/history');
  return response.data;
}
