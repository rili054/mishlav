import axios from 'axios'

axios.defaults.withCredentials = true
axios.defaults.baseURL = 'http://localhost:5173'

export const usersService = {
  getAll: () => axios.get('/api/users').then(r => r.data),
  add: (userData) => axios.post('/api/users', userData).then(r => r.data),
  remove: (id) => axios.delete(`/api/users/${id}`),
  updateProfile: (payload) => axios.put('/api/users/profile', payload).then(r => r.data),
  verifyPassword: (password) => axios.post('/api/users/verify-password', { password }).then(r => r.data),
}
