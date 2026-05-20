import { apiClient } from './client';
import { CategoryRequestDTO, CategoryResponseDTO } from '../types';

export async function getAllCategories() {
  const response = await apiClient.get<CategoryResponseDTO[]>('/categories');
  return response.data;
}

export async function getCategoryById(categoryId: string) {
  const response = await apiClient.get<CategoryResponseDTO>(`/categories/${categoryId}`);
  return response.data;
}

export async function createCategory(payload: CategoryRequestDTO) {
  const response = await apiClient.post<CategoryResponseDTO>('/admin/categories', payload);
  return response.data;
}

export async function updateCategory(categoryId: string, payload: CategoryRequestDTO) {
  const response = await apiClient.put<CategoryResponseDTO>(`/admin/categories/${categoryId}`, payload);
  return response.data;
}

export async function deleteCategory(categoryId: string) {
  const response = await apiClient.delete(`/admin/categories/${categoryId}`);
  return response.data;
}
