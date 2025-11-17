import apiClient from './config';

export const userAPI = {
  register: (userData: { name: string; email: string; password: string }) =>
    apiClient.post('/userRegister', userData),

  login: (credentials: { email: string; password: string }) =>
    apiClient.post('/login', credentials),

  getUser: () => apiClient.get('/getUser'),

  getParticularUser: (id: string) => apiClient.get(`/getParticularUser/${id}`),

  updateUser: (id: string, userData: any) =>
    apiClient.put(`/updateUser/${id}`, userData),
};
