import { useState, useEffect } from 'react'
import axios from 'axios'

export function useVisits(wardId) {
  const [visits, setVisits] = useState([])

  useEffect(() => {
    if (!wardId) return
    axios.get(`/api/visits?wardId=${wardId}`).then(r => setVisits(r.data))
  }, [wardId])

  const addVisit = async (formData) => {
    const { data } = await axios.post('/api/visits', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    setVisits(prev => [data, ...prev])
    return data
  }

  return { visits, addVisit }
}
