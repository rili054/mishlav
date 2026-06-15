import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function PersonalDetails({ wardId, onChange }) {
  const { showToast } = useToast()
  const [ward, setWard] = useState({})
  
  useEffect(() => {
    axios.get(`/api/wards/base/${wardId}`)
      .then(r => setWard(r.data))
      .catch(() => showToast('שגיאה בטעינה', 'error'))
  }, [wardId, showToast])
  
  const handleSave = async () => {
    try {
      await axios.put(`/api/wards/base/${wardId}`, {
        firstName: ward.first_name,
        lastName: ward.last_name,
        caseNumber: ward.case_number,
        birthDate: ward.birth_date,
        status: ward.status
      })
      showToast('פרטים אישיים עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['first_name', 'שם פרטי'], ['last_name', 'שם משפחה'],
    ['birth_date', 'תאריך לידה', 'date'], ['status', 'סטטוס']
  ]
  
  return (
    <>
      <div className="tab-grid">
        {fields.map(([key, label, type = 'text']) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            <input type={type} name={key} value={ward[key] || ''} onChange={handleChange} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור פרטים אישיים</button>
      </div>
    </>
  )
}
