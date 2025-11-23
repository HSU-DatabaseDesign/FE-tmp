import { apiClient } from './client';

// 소설 관련 API
export const novelsAPI = {
  // 소설 목록 조회
  getList: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/novels?${queryString}` : '/novels';
    return await apiClient.get(endpoint);
  },

  // TOP 30 소설 목록
  getTop30: async () => {
    return await apiClient.get('/novels/top30');
  },

  // 플랫폼별 BEST 소설
  getPlatformBest: async (platform) => {
    return await apiClient.get(`/novels/platform/${platform}`);
  },

  // 장르별 소설 목록
  getByGenre: async (genre) => {
    return await apiClient.get(`/novels/genre/${genre}`);
  },

  // 소설 상세 조회
  getDetail: async (id) => {
    return await apiClient.get(`/novels/${id}`);
  },

  // 소설 검색
  search: async (keyword) => {
    return await apiClient.get(`/novels/search?keyword=${encodeURIComponent(keyword)}`);
  },
};
