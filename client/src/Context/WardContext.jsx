import { createContext, useContext, useState, useCallback } from 'react'
import axios from 'axios'

const WardContext = createContext()

export function WardProvider({ children }) {
  const [wards, setWards] = useState([])

  const fetchWards = useCallback(async () => {
    const { data } = await axios.get('/api/wards')
    setWards(data)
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
    <WardContext.Provider value={{ wards, fetchWards, addWard, updateWard, deleteWard }}>
      {children}
    </WardContext.Provider>
  )
}

export const useWardContext = () => useContext(WardContext)
