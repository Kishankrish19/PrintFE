import { apiClient } from './client';
import { ProductRequestDTO, ProductResponseDTO } from '../types';

export async function getAllProducts() {
  const response = await apiClient.get<ProductResponseDTO[]>('/products');
  return response.data;
}

export async function getProductById(productId: string) {
  const response = await apiClient.get<ProductResponseDTO>(`/products/${productId}`);
  return response.data;
}

export async function getFeaturedProducts() {
  const response = await apiClient.get<ProductResponseDTO[]>('/products/featured');
  return response.data;
}

export async function getBestSellers() {
  const response = await apiClient.get<ProductResponseDTO[]>('/products/best-sellers');
  return response.data;
}

export async function createProduct(payload: ProductRequestDTO) {
  const response = await apiClient.post<ProductResponseDTO>('/admin/products', payload);
  return response.data;
}

export async function updateProduct(productId: string, payload: ProductRequestDTO) {
  const response = await apiClient.put<ProductResponseDTO>(`/admin/products/${productId}`, payload);
  return response.data;
}

export async function deleteProduct(productId: string) {
  const response = await apiClient.delete(`/admin/products/${productId}`);
  return response.data;
}
