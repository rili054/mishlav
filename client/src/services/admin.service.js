import axios from 'axios'

export const adminService = {
  getStats: () => axios.get('/api/admin/stats').then(r => r.data),
}
