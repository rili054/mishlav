import axios from 'axios'

axios.defaults.withCredentials = true

export const authService = {
  getMe: () => axios.get('/api/auth/me').then(r => r.data),
  login: (email, password) => axios.post('/api/auth/login', { email, password }).then(r => r.data),
  logout: () => axios.post('/api/auth/logout'),
}
