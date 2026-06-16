import axios from 'axios'

export const wardsService = {
  getAll: () => axios.get('/api/wards').then(r => r.data),
  add: (data) => axios.post('/api/wards', data).then(r => r.data),
  update: (id, data) => axios.put(`/api/wards/${id}`, data).then(r => r.data),
  remove: (id) => axios.delete(`/api/wards/${id}`),
}
