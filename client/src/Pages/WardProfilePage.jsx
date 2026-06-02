import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import WardCard from '../Components/WardCard/WardCard'
import LoadingSpinner from '../Components/UI/LoadingSpinner'
import { useWards } from '../Hooks/useWards'
import { useToast } from '../Context/ToastContext'

export default function WardProfilePage() {
  const { id } = useParams()
  const { update } = useWards()
  const { showToast } = useToast()
  const [ward, setWard] = useState(null)

  useEffect(() => {
    axios.get(`/api/wards/${id}`).then(r => setWard(r.data))
  }, [id])

  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSave = async () => {
    try {
      await update(id, ward)
      showToast('אשל"ת עודכן בהצלחה')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }

  if (!ward) return <LoadingSpinner />

  return (
    <div style={{ padding: '1.5rem' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#1e3a5f' }}>
        {ward.firstName} {ward.lastName}
      </h1>
      <WardCard ward={ward} onChange={handleChange} onSave={handleSave} />
    </div>
  )
}
