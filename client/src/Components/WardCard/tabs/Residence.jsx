import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Residence({ wardId }) {
  const { showToast } = useToast()
  const [ward, setWard] = useState({})
  const [originalWard, setOriginalWard] = useState({})
  
  useEffect(() => {
    axios.get(`/api/wards/living/${wardId}`)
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
      await axios.put(`/api/wards/living/${wardId}`, {
        typeResidence: ward.type_residence,
        nameInstitution: ward.name_institution,
        address: ward.address,
        city: ward.city
      })
      setOriginalWard(ward)
      showToast('מידע מגורים עודכן')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['type_residence', 'סוג מגורים', 'select', ['דירה פרטית','דיור בקהילה', 'בית אבות', 'דיור מוגן', 'מוסד']],
    ...(ward.type_residence !== 'דירה פרטית' ? [['name_institution', 'שם המוסד']] : []),
    ['address', 'כתובת'], ['city', 'עיר']
  ]
  
  return (
    <>
      <div className="tab-grid">
        {fields.map(([key, label, type = 'text', options]) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            {type === 'select' ? (
              <select name={key} value={ward[key] || ''} onChange={handleChange}>
                <option value="">בחר</option>
                {options.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input type={type} name={key} value={ward[key] || ''} onChange={handleChange} />
            )}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור מגורים</button>
      </div>
    </>
  )
}
