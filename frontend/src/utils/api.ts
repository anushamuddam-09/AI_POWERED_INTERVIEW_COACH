import apiClient from './apiClient';

export const authAPI = {
  register: (data: any) => apiClient.post('/auth/register', data),
  login: (data: any) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
  updateProfile: (data: any) => apiClient.put('/auth/profile', data),
  uploadResume: (formData: FormData) => {
    // Don't set Content-Type header - let axios handle it for multipart data
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };
    return apiClient.post('/resume/upload', formData, config);
  },
  getResumeDetails: () => apiClient.get('/resume/details'),
  deleteResume: () => apiClient.delete('/resume'),
};

export const interviewAPI = {
  startInterview: (data: any) => apiClient.post('/interview/start', data),
  submitAnswer: (data: any) => apiClient.post('/interview/submit-answer', data),
  completeInterview: (data: any) => apiClient.post('/interview/complete', data),
  getInterviewDetails: (id: string) => apiClient.get(`/interview/${id}`),
  getInterviewHistory: (page?: number, limit?: number) =>
    apiClient.get('/interview', { params: { page, limit } }),
};

export const performanceAPI = {
  getOverview: () => apiClient.get('/performance/overview'),
  getDetailedPerformance: (id: string) => apiClient.get(`/performance/${id}`),
  getProgressAnalytics: () => apiClient.get('/performance/analytics'),
};

export const socialAPI = {
  add: (data: any) => apiClient.post('/social/add', data),
  list: () => apiClient.get('/social/my-links'),
  update: (platform: string, data: any) => apiClient.put(`/social/${platform}`, data),
  remove: (platform: string) => apiClient.delete(`/social/${platform}`),
  publicProfile: (userId: string) => apiClient.get(`/social/profile/${userId}`),
};

export const streakAPI = {
  get: () => apiClient.get('/streak'),
  stats: () => apiClient.get('/streak/stats'),
  recordActivity: (data?: any) => apiClient.post('/streak/record-activity', data || {}),
};

export const rewardsAPI = {
  get: () => apiClient.get('/rewards'),
  achievements: () => apiClient.get('/rewards/achievements'),
  progress: () => apiClient.get('/rewards/progress'),
  leaderboard: (limit?: number) => apiClient.get('/rewards/leaderboard', { params: { limit } }),
  availableBadges: () => apiClient.get('/rewards/available-badges'),
};
