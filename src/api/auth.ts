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
