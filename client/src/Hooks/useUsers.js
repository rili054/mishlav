import { useState, useEffect } from 'react'
import axios from 'axios'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (loaded) return
    axios.get('/api/users')
      .then(r => {
        setUsers(r.data)
        setLoaded(true)
      })
      .catch(() => {})
  }, [loaded])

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
