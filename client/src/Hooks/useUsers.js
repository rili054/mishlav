import { useState, useEffect } from 'react'
import { usersService } from '../services/users.service'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (loaded) return
    usersService.getAll()
      .then(data => {
        setUsers(data)
        setLoaded(true)
      })
      .catch(() => {})
  }, [loaded])

  const addUser = async (userData) => {
    const data = await usersService.add(userData)
    setUsers(prev => [...prev, data])
    return data
  }

  const deleteUser = async (id) => {
    await usersService.remove(id)
    setUsers(prev => prev.filter(u => u.id !== id))
  }

  return { users, addUser, deleteUser }
}
