import { apiClient } from './client';

// 인증 관련 API
export const authAPI = {
  // 로그인
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials);
    if (response.accessToken) {
      localStorage.setItem('accessToken', response.accessToken);
      if (response.refreshToken) {
        localStorage.setItem('refreshToken', response.refreshToken);
      }
    }
    return response;
  },

  // 회원가입
  register: async (userData) => {
    return await apiClient.post('/auth/register', userData);
  },

  // 로그아웃
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  // 토큰 갱신
  refreshToken: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post('/auth/refresh', { refreshToken });
    if (response.accessToken) {
      localStorage.setItem('accessToken', response.accessToken);
    }
    return response;
  },
};
