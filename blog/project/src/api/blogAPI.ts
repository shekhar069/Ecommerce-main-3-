import apiClient from './config';

export const blogAPI = {
  createBlog: (blogData: any) => apiClient.post('/blogCreate', blogData),

  getBlogs: () => apiClient.get('/getBlogs'),

  getSingleBlog: (id: string) => apiClient.get(`/getSingleBlog/${id}`),

  updateBlog: (id: string, blogData: any) =>
    apiClient.put(`/updateBlog/${id}`, blogData),

  deleteBlog: (id: string) => apiClient.delete(`/deleteBlog/${id}`),
};
