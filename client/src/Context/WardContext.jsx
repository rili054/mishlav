import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { wardsService } from '../services/wards.service'

const WardContext = createContext()

export function WardProvider({ children }) {
  const [wards, setWards] = useState([])
  const loadedRef = useRef(false)

  const fetchWards = useCallback(async () => {
    if (loadedRef.current) return
    try {
      const data = await wardsService.getAll()
      setWards(data)
      loadedRef.current = true
    } catch (err) {
      console.error('Error fetching wards:', err)
    }
  }, [])

  const refetchWards = useCallback(async () => {
    try {
      const data = await wardsService.getAll()
      setWards(data)
      loadedRef.current = true
    } catch (err) {
      console.error('Error refetching wards:', err)
    }
  }, [])

  const addWard = async (wardData) => {
    const data = await wardsService.add(wardData)
    setWards(prev => [...prev, data])
    return data
  }

  const updateWard = async (id, wardData) => {
    const data = await wardsService.update(id, wardData)
    setWards(prev => prev.map(w => w.id === id ? data : w))
    return data
  }

  const deleteWard = async (id) => {
    await wardsService.remove(id)
    setWards(prev => prev.filter(w => w.id !== id))
  }

  return (
    <WardContext.Provider value={{ wards, fetchWards, refetchWards, addWard, updateWard, deleteWard }}>
      {children}
    </WardContext.Provider>
  )
}

export const useWardContext = () => useContext(WardContext)
