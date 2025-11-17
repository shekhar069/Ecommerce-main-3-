import apiClient from './config';

export const commentAPI = {
  createComment: (commentData: any) =>
    apiClient.post('/commentCreate', commentData),

  getAllComments: () => apiClient.get('/getAllComments'),

  deleteComment: (id: string) => apiClient.delete(`/deleteComment/${id}`),
};
