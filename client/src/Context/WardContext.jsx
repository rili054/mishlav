import { createContext, useContext, useState, useCallback, useRef } from 'react'
import axios from 'axios'

const WardContext = createContext()

export function WardProvider({ children }) {
  const [wards, setWards] = useState([])
  const loadedRef = useRef(false)

  const fetchWards = useCallback(async () => {
    if (loadedRef.current) return
    try {
      const { data } = await axios.get('/api/wards')
      setWards(data)
      loadedRef.current = true
    } catch (err) {
      console.error('Error fetching wards:', err)
    }
  }, [])

  const refetchWards = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/wards')
      setWards(data)
      loadedRef.current = true
    } catch (err) {
      console.error('Error refetching wards:', err)
    }
  }, [])

  const addWard = async (wardData) => {
    const { data } = await axios.post('/api/wards', wardData)
    setWards(prev => [...prev, data])
    return data
  }

  const updateWard = async (id, wardData) => {
    const { data } = await axios.put(`/api/wards/${id}`, wardData)
    setWards(prev => prev.map(w => w.id === id ? data : w))
    return data
  }

  const deleteWard = async (id) => {
    await axios.delete(`/api/wards/${id}`)
    setWards(prev => prev.filter(w => w.id !== id))
  }

  return (
    <WardContext.Provider value={{ wards, fetchWards, refetchWards, addWard, updateWard, deleteWard }}>
      {children}
    </WardContext.Provider>
  )
}

export const useWardContext = () => useContext(WardContext)
