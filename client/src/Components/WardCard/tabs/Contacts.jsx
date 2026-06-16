import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Contacts({ wardId }) {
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
      showToast('אנשי קשר עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['contact1Name', 'איש קשר 1 - שם'], ['contact1Phone', 'טלפון'],
    ['contact1Relation', 'קשר'], ['contact2Name', 'איש קשר 2 - שם'],
    ['contact2Phone', 'טלפון'], ['contact2Relation', 'קשר'],
    ['emergencyContact', 'איש קשר חירום'], ['emergencyPhone', 'טלפון חירום']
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
        <button className="btn-primary" onClick={handleSave}>שמור אנשי קשר</button>
      </div>
    </>
  )
}
