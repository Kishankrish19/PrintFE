import { apiClient } from './client';
import { PromotionalBannerRequestDTO, PromotionalBannerResponseDTO } from '../types';

export async function getBanners() {
  const response = await apiClient.get<PromotionalBannerResponseDTO[]>('/banners');
  return response.data;
}

export async function createBanner(payload: PromotionalBannerRequestDTO) {
  const response = await apiClient.post<PromotionalBannerResponseDTO>('/admin/banners', payload);
  return response.data;
}

export async function deleteBanner(bannerId: string) {
  const response = await apiClient.delete(`/admin/banners/${bannerId}`);
  return response.data;
}
