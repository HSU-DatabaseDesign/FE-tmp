import { apiClient } from './client';

// 리뷰 관련 API
export const reviewsAPI = {
  // 리뷰 목록 조회 (소설별)
  getByNovel: async (novelId) => {
    return await apiClient.get(`/reviews/novel/${novelId}`);
  },

  // 리뷰 작성
  create: async (reviewData) => {
    return await apiClient.post('/reviews', reviewData);
  },

  // 리뷰 수정
  update: async (reviewId, reviewData) => {
    return await apiClient.put(`/reviews/${reviewId}`, reviewData);
  },

  // 리뷰 삭제
  delete: async (reviewId) => {
    return await apiClient.delete(`/reviews/${reviewId}`);
  },

  // 베스트 리뷰어 조회
  getBestReviewers: async () => {
    return await apiClient.get('/reviews/best-reviewers');
  },
};
