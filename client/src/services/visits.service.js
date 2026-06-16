import axios from 'axios'

export const visitsService = {
  getByWard: (wardId) => axios.get(`/api/visits?wardId=${wardId}`).then(r => r.data),
  add: (formData) => axios.post('/api/visits', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(r => r.data),
}
