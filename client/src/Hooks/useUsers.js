import { useState, useEffect } from 'react'
import axios from 'axios'

export function useUsers() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios.get('/api/users').then(r => setUsers(r.data))
  }, [])

  const addUser = async (userData) => {
    const { data } = await axios.post('/api/users', userData)
    setUsers(prev => [...prev, data])
    return data
  }

  const deleteUser = async (id) => {
    await axios.delete(`/api/users/${id}`)
    setUsers(prev => prev.filter(u => u.id !== id))
  }

  return { users, addUser, deleteUser }
}
