import { apiClient, setStoredToken } from './client';
import { AuthResponseDTO, OtpRequestDTO, OtpVerifyDTO } from '../types';

export async function sendOtp(payload: OtpRequestDTO) {
  const response = await apiClient.post<string>('/auth/otp/send', payload);
  return response.data;
}

export async function verifyOtp(payload: OtpVerifyDTO) {
  const response = await apiClient.post<AuthResponseDTO>('/auth/otp/verify', payload);
  if (response.data.accessToken) {
    setStoredToken(response.data.accessToken);
  }
  return response.data;
}
