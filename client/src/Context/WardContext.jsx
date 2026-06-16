import { createContext, useContext, useState, useCallback } from 'react'
import axios from 'axios'
import cache from '../utils/cache.js'

const WardContext = createContext()
const CACHE_KEY = 'wards'

export function WardProvider({ children }) {
  const [wards, setWards] = useState(() => cache.get(CACHE_KEY) || [])

  const fetchWards = useCallback(async () => {
    // בדיקה אם יש cache תקף
    const cached = cache.get(CACHE_KEY)
    if (cached && cached.length > 0) {
      setWards(cached)
      return
    }

    try {
      const { data } = await axios.get('/api/wards')
      setWards(data)
      cache.set(CACHE_KEY, data)
    } catch (err) {
      console.error('Error fetching wards:', err)
    }
  }, [])

  const refetchWards = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/wards')
      setWards(data)
      cache.set(CACHE_KEY, data)
    } catch (err) {
      console.error('Error refetching wards:', err)
    }
  }, [])

  const addWard = async (wardData) => {
    const { data } = await axios.post('/api/wards', wardData)
    cache.update(CACHE_KEY, (prev) => [...prev, data])
    setWards(cache.get(CACHE_KEY))
    return data
  }

  const updateWard = async (id, wardData) => {
    const { data } = await axios.put(`/api/wards/${id}`, wardData)
    cache.update(CACHE_KEY, (prev) => prev.map(w => w.id === id ? data : w))
    setWards(cache.get(CACHE_KEY))
    return data
  }

  const deleteWard = async (id) => {
    await axios.delete(`/api/wards/${id}`)
    cache.update(CACHE_KEY, (prev) => prev.filter(w => w.id !== id))
    setWards(cache.get(CACHE_KEY))
  }

  return (
    <WardContext.Provider value={{ wards, fetchWards, refetchWards, addWard, updateWard, deleteWard }}>
      {children}
    </WardContext.Provider>
  )
}

export const useWardContext = () => useContext(WardContext)
