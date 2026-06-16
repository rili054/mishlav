import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Caregiver({ wardId }) {
  const { showToast } = useToast()
  const [ward, setWard] = useState({})
  const [originalWard, setOriginalWard] = useState({})
  
  useEffect(() => {
    axios.get(`/api/wards/base/${wardId}`)
      .then(r => {
        setWard(r.data)
        setOriginalWard(r.data)
      })
      .catch(() => showToast('שגיאה בטעינה', 'error'))
  }, [wardId, showToast])
  
  const handleSave = async () => {
    const hasChanges = JSON.stringify(ward) !== JSON.stringify(originalWard)
    
    if (!hasChanges) {
      showToast('לא בוצעו שינויים', 'info')
      return
    }
    
    try {
      await axios.put(`/api/wards/base/${wardId}`, ward)
      setOriginalWard(ward)
      showToast('פרטי מטפל עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['caregiverName', 'שם המטפל'], ['caregiverRole', 'תפקיד'],
    ['caregiverPhone', 'טלפון'], ['caregiverAgency', 'סוכנות / ארגון'],
    ['caregiverHours', 'שעות טיפול'], ['caregiverNotes', 'הערות', 'textarea']
  ]
  
  return (
    <>
      <div className="tab-grid">
        {fields.map(([key, label, type = 'text']) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            {type === 'textarea'
              ? <textarea name={key} value={ward[key] || ''} onChange={handleChange} rows={3} />
              : <input type="text" name={key} value={ward[key] || ''} onChange={handleChange} />
            }
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור מטפל</button>
      </div>
    </>
  )
}
