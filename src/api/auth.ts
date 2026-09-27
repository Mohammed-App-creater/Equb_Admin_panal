import api from './axios';
import { User } from '../types';

export const login = async (data: { phone: string; password: string }): Promise<{ token: string }> => {
  const response = await api.post<{ token: string }>('/login', data);
  return response.data;
};

/** GET /api/owner/profile/ — flat account + owner display name/photo */
export const getProfile = async (): Promise<User> => {
  const response = await api.get<User>('/profile/');
  return response.data;
};

/** POST /api/owner/password-reset/request/ — texts a 6-digit code (same reply whether or not the phone exists) */
export const requestPasswordReset = async (phone: string): Promise<{ detail: string; debug_code?: string }> => {
  const response = await api.post('/password-reset/request/', { phone });
  return response.data;
};

/** POST /api/owner/password-reset/confirm/ — sets the new password and revokes existing sessions */
export const confirmPasswordReset = async (data: {
  phone: string;
  code: string;
  new_password: string;
  confirm_password: string;
}): Promise<{ detail: string }> => {
  const response = await api.post('/password-reset/confirm/', data);
  return response.data;
};

