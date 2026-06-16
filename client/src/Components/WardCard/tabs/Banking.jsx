import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Banking({ wardId }) {
  const { showToast } = useToast()
  const [ward, setWard] = useState({})
  const [originalWard, setOriginalWard] = useState({})
  
  useEffect(() => {
    axios.get(`/api/wards/bank/${wardId}`)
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
      await axios.put(`/api/wards/bank/${wardId}`, {
        bankName: ward.bank_name,
        branchNumber: ward.branch,
        accountNumber: ward.account_number,
        balanceDayAppointment: ward.Balance_day_appointment
      })
      setOriginalWard(ward)
      showToast('פרטי בנק עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['bank_name', 'שם בנק'], ['branch', 'מספר סניף'], 
    ['account_number', 'מספר חשבון'], ['Balance_day_appointment', 'יתרה']
  ]
  
  return (
    <>
      <div className="tab-grid">
        {fields.map(([key, label]) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            <input type="text" name={key} value={ward[key] || ''} onChange={handleChange} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור פרטי בנק</button>
      </div>
    </>
  )
}
