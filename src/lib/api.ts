import { LoginRequest, LoginResponse, VerifyRequest, VerifyResponse, LogoutResponse } from '@/types/auth';

const API_BASE_URL = 'http://82.115.21.156:8000';

export const api = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/accounts/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('خطا در ارسال درخواست لاگین');
    }

    return response.json();
  },

  async verify(data: VerifyRequest): Promise<VerifyResponse> {
    const response = await fetch(`${API_BASE_URL}/accounts/verify-login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('کد وارد شده صحیح نیست');
    }

    return response.json();
  },

  async logout(accessToken: string): Promise<LogoutResponse> {
    const response = await fetch(`${API_BASE_URL}/accounts/logout/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('خطا در خروج از سیستم');
    }

    return response.json();
  },
};
