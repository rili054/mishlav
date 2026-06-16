import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

const ALLOWANCE_TYPES = [
  'קצבת נכות',
  'קצבת זקנה',
  'קצבת שאירים',
  'קצבת ילדים',
  'קצבת טיפול',
  'קצבת הבטחת הכנסה',
  'שירותי נכות',
  'אחר'
]

export default function NationalInsurance({ wardId }) {
  const { showToast } = useToast()
  const [ward, setWard] = useState({})
  const [originalWard, setOriginalWard] = useState({})
  const [selectedAllowances, setSelectedAllowances] = useState([])
  const [originalAllowances, setOriginalAllowances] = useState([])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    axios.get(`/api/wards/national-security/${wardId}`)
      .then(r => {
        setWard(r.data)
        setOriginalWard(r.data)
        if (r.data.allowances_type) {
          const types = r.data.allowances_type.split(',').filter(t => t)
          setSelectedAllowances(types)
          setOriginalAllowances(types)
        }
      })
      .catch(() => showToast('שגיאה בטעינה', 'error'))
  }, [wardId, showToast])

  const handleSave = async () => {
    const wardChanged = JSON.stringify(ward) !== JSON.stringify(originalWard)
    const allowancesChanged = JSON.stringify(selectedAllowances) !== JSON.stringify(originalAllowances)
    
    if (!wardChanged && !allowancesChanged) {
      showToast('לא בוצעו שינויים', 'info')
      return
    }
    
    try {
      await axios.put(`/api/wards/national-security/${wardId}`, {
        branchCare: ward.branch_care,
        allowancesType: selectedAllowances.join(','),
        allowancesAmount: ward.allowances_amount
      })
      setOriginalWard(ward)
      setOriginalAllowances(selectedAllowances)
      showToast('פרטי ביטוח לאומי עודכנו')
    } catch {
      showToast('שגיאה בשמירה', 'error')
    }
  }

  const handleCheckboxChange = (allowance) => {
    setSelectedAllowances(prev => {
      if (prev.includes(allowance)) {
        return prev.filter(a => a !== allowance)
      } 
     if(prev.includes('לא צוין') && allowance !== 'לא צוין') {
       return prev.filter(a => a !== 'לא צוין').concat(allowance)
      }
      else 
        {
        return [...prev, allowance]
      }
    })
  }

  const handleChange = (e) => {
    setWard(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const fields = [
    ['branch_care', 'סניף טיפול'],
    ['allowances_amount', 'סכום קצבאות']
  ]

  return (
    <>
      <div>
        <div className="form-group" style={{ marginBottom: '1.5rem', position: 'relative' }} ref={dropdownRef}>
          <label>סוגי קצבאות</label>
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            style={{ 
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              cursor: 'pointer',
              backgroundColor: 'white',
              minHeight: '38px',
              width: '250px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <span style={{ color: selectedAllowances.length > 0 ? '#000' : '#9ca3af' }}>
              {selectedAllowances.length > 0 ? selectedAllowances.join(', ') : 'בחר סוגי קצבאות'}
            </span>
            <span style={{ marginRight: '0.5rem' }}>▼</span>
          </div>
          
          {isDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              marginTop: '4px',
              maxHeight: '200px',
              width: '250px',
              overflowY: 'auto',
              zIndex: 1000,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              {ALLOWANCE_TYPES.map(allowance => (
                <div 
                  key={allowance}
                  onClick={() => handleCheckboxChange(allowance)}
                  style={{
                    padding: '0.5rem 0.75rem',
                    cursor: 'pointer',
                    borderBottom: '1px solid #f3f4f6',
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '0.875rem',
                    backgroundColor: selectedAllowances.includes(allowance) ? '#eff6ff' : 'white',
                    transition: 'background-color 0.15s'
                  }}
                  onMouseEnter={(e) => {
                    if (!selectedAllowances.includes(allowance)) {
                      e.currentTarget.style.backgroundColor = '#f9fafb'
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = selectedAllowances.includes(allowance) ? '#eff6ff' : 'white'
                  }}
                >
                  <input 
                    type="checkbox"
                    checked={selectedAllowances.includes(allowance)}
                    readOnly
                    style={{ marginLeft: '0.5rem', cursor: 'pointer', width: '14px', height: '14px' }}
                  />
                  <span>{allowance}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="tab-grid">
          {fields.map(([key, label]) => (
            <div className="form-group" key={key}>
              <label>{label}</label>
              <input type="text" name={key} value={ward[key] || ''} onChange={handleChange} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'left' }}>
        <button className="btn-primary" onClick={handleSave}>שמור ביטוח לאומי</button>
      </div>
    </>
  )
}
