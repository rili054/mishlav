import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Miscellaneous({ wardId }) {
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
      showToast('פרטים עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      <div className="tab-grid">
        {[['religion', 'דת'], ['nationality', 'לאום'], ['languages', 'שפות'], ['hobbies', 'תחביבים']].map(([key, label]) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            <input type="text" name={key} value={ward[key] || ''} onChange={handleChange} />
          </div>
        ))}
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label>הערות כלליות</label>
          <textarea name="generalNotes" value={ward.generalNotes || ''} onChange={handleChange} rows={4} />
        </div>
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור שונות</button>
      </div>
    </>
  )
}
