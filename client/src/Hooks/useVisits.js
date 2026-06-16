import { useState, useEffect, useCallback } from 'react'
import { visitsService } from '../services/visits.service'

export function useVisits(wardId) {
  const [visits, setVisits] = useState([])

  const fetchVisits = useCallback(async () => {
    if (!wardId) return
    const data = await visitsService.getByWard(wardId)
    setVisits(data)
  }, [wardId])

  useEffect(() => {
    fetchVisits()
  }, [fetchVisits])

  const addVisit = async (formData) => {
    const data = await visitsService.add(formData)
    await fetchVisits()
    return data
  }

  return { visits, addVisit }
}
