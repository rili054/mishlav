import { useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Guardian({ wardId }) {
  const { showToast } = useToast()
  const [ward, setWard] = useState({})
  const [originalWard, setOriginalWard] = useState({})
  
  useEffect(() => {
    axios.get(`/api/wards/ordain/${wardId}`)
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
      await axios.put(`/api/wards/ordain/${wardId}`, {
        typeOrdain: ward.type_ordain,
        ordainDate: ward.ordain_date,
        isTemporary: ward.is_temporary,
        inspector: ward.inspector,
        attorney: ward.attorney,
        courtCase: ward.court_case,
        courtName: ward.court_name
      })
      setOriginalWard(ward)
      showToast('פרטי אפוטרופסות עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }
  
  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['type_ordain', 'סוג אפוטרופסות', 'select', ['גוף', 'רכוש', 'גוף ורכוש']],
    ['ordain_date', 'תאריך מינוי', 'date'],
    ['is_temporary', 'זמני', 'select', ['true', 'false']],
    ['inspector', 'מפקח'],
    ['attorney', 'עורך דין'],
    ['court_case', 'מספר תיק'],
    ['court_name', 'שם בית משפט']
  ]
  
  return (
    <>
      <div className="tab-grid">
        {fields.map(([key, label, type = 'text', options]) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            {type === 'select' ? (
              <select name={key} value={ward[key] ?? ''} onChange={handleChange}>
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
        <button className="btn-primary" onClick={handleSave}>שמור אפוטרופסות</button>
      </div>
    </>
  )
}
