import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Health({ wardId }) {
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
      showToast('פרטי בריאות עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['hmo', 'קופת חולים', 'select', ['מכבי', 'כללית', 'לאומית', 'מאוחדת']],
    ['healthStatus', 'מצב בריאותי'], ['diagnoses', 'אבחנות', 'textarea'],
    ['medications', 'תרופות', 'textarea'], ['allergies', 'אלרגיות'],
    ['doctorName', 'שם רופא מטפל'], ['doctorPhone', 'טלפון רופא']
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
            ) : type === 'textarea' ? (
              <textarea name={key} value={ward[key] || ''} onChange={handleChange} rows={3} />
            ) : (
              <input type="text" name={key} value={ward[key] || ''} onChange={handleChange} />
            )}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור בריאות</button>
      </div>
    </>
  )
}
