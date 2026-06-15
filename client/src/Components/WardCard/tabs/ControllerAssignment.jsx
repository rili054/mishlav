import { useState, useEffect, useCallback } from 'react'
import { useUsers } from '../../../Hooks/useUsers'
import { useToast } from '../../../Context/ToastContext'
import axios from 'axios'

export default function ControllerAssignment({ wardId }) {
  const { users } = useUsers()
  const { showToast } = useToast()
  const [assignedControllers, setAssignedControllers] = useState([])
  const [selectedController, setSelectedController] = useState('')
  const [loading, setLoading] = useState(true)

  const controllers = users.filter(u => u.role === 'controller')

  const fetchAssignedControllers = useCallback(async () => {
    try {
      const { data } = await axios.get(`/api/wards/${wardId}/controllers`)
      setAssignedControllers(data)
    } catch (err) {
      console.error('Error fetching controllers:', err)
    } finally {
      setLoading(false)
    }
  }, [wardId])

  useEffect(() => {
    fetchAssignedControllers()
  }, [fetchAssignedControllers])

  const handleAssign = async () => {
    if (!selectedController) return
    try {
      await axios.post(`/api/wards/${wardId}/assign`, { controllerId: selectedController })
      showToast('בקר הוקצה בהצלחה')
      setSelectedController('')
      await fetchAssignedControllers()
    } catch (err) {
      showToast(err.response?.data?.message || 'שגיאה בהקצאת בקר', 'error')
    }
  }

  const handleUnassign = async (controllerId) => {
    try {
      await axios.post(`/api/wards/${wardId}/unassign`, { controllerId })
      showToast('הקצאה בוטלה')
      await fetchAssignedControllers()
    } catch (err) {
      showToast('שגיאה בביטול הקצאה', 'error')
    }
  }

  if (loading) return <p>טוען...</p>

  return (
    <div>
      <h3>ניהול בקרים</h3>
      
      <div style={{ marginBottom: '2rem' }}>
        <h4>הוסף בקר</h4>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <select 
            value={selectedController} 
            onChange={e => setSelectedController(e.target.value)}
            style={{ flex: 1 }}
          >
            <option value="">בחר בקר</option>
            {controllers
              .filter(c => !assignedControllers.find(ac => ac.id === c.id))
              .map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
              ))
            }
          </select>
          <button 
            className="btn-primary" 
            onClick={handleAssign}
            disabled={!selectedController}
          >
            הוסף
          </button>
        </div>
      </div>

      <div>
        <h4>בקרים מוקצים</h4>
        {assignedControllers.length === 0 ? (
          <p style={{ color: '#9ca3af' }}>אין בקרים מוקצים</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>שם</th>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>אימייל</th>
                <th style={{ padding: '0.5rem', textAlign: 'right' }}>תאריך הקצאה</th>
                <th style={{ padding: '0.5rem', textAlign: 'center' }}>פעולות</th>
              </tr>
            </thead>
            <tbody>
              {assignedControllers.map(c => (
                <tr key={c.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '0.5rem' }}>{c.name}</td>
                  <td style={{ padding: '0.5rem' }}>{c.email}</td>
                  <td style={{ padding: '0.5rem' }}>{new Date(c.assignedAt).toLocaleDateString('he-IL')}</td>
                  <td style={{ padding: '0.5rem', textAlign: 'center' }}>
                    <button 
                      className="btn-danger" 
                      onClick={() => handleUnassign(c.id)}
                      style={{ fontSize: '0.875rem' }}
                    >
                      הסר
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
