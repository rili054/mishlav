import { useState, useEffect } from 'react'
import axios from 'axios'
import cache from '../utils/cache'

const CACHE_KEY = 'users'

export function useUsers() {
  const [users, setUsers] = useState(() => cache.get(CACHE_KEY) || [])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (loaded) return
    
    // בדיקה אם יש cache תקף
    const cached = cache.get(CACHE_KEY)
    if (cached && cached.length > 0) {
      setUsers(cached)
      setLoaded(true)
      return
    }

    axios.get('/api/users')
      .then(r => {
        setUsers(r.data)
        cache.set(CACHE_KEY, r.data)
        setLoaded(true)
      })
      .catch(() => {})
  }, [loaded])

  const addUser = async (userData) => {
    const { data } = await axios.post('/api/users', userData)
    cache.update(CACHE_KEY, (prev) => [...prev, data])
    setUsers(cache.get(CACHE_KEY))
    return data
  }

  const deleteUser = async (id) => {
    await axios.delete(`/api/users/${id}`)
    cache.update(CACHE_KEY, (prev) => prev.filter(u => u.id !== id))
    setUsers(cache.get(CACHE_KEY))
  }

  return { users, addUser, deleteUser }
}
