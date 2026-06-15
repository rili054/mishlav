import { useState, useEffect } from 'react'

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

export default function NationalInsurance({ ward, onChange }) {
  const [selectedAllowances, setSelectedAllowances] = useState([])

  useEffect(() => {
    if (ward.allowancesType) {
      const types = ward.allowancesType.split(',').filter(t => t)
      setSelectedAllowances(types)
    }
  }, [ward.allowancesType])

  const handleSelectChange = (e) => {
    const options = Array.from(e.target.selectedOptions)
    const values = options.map(opt => opt.value)
    setSelectedAllowances(values)
    
    onChange({
      target: {
        name: 'allowancesType',
        value: values.join(',')
      }
    })
  }

  const fields = [
    ['branchCare', 'סניף טיפול'],
    ['allowancesAmount', 'סכום קצבאות']
  ]

  return (
    <div>
      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label>סוגי קצבאות (לחץ Ctrl לבחירה מרובה)</label>
        <select 
          multiple 
          value={selectedAllowances} 
          onChange={handleSelectChange}
          style={{ height: '200px', width: '100%' }}
        >
          {ALLOWANCE_TYPES.map(allowance => (
            <option key={allowance} value={allowance}>
              {allowance}
            </option>
          ))}
        </select>
        {selectedAllowances.length > 0 && (
          <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#6b7280' }}>
            נבחרו: {selectedAllowances.join(', ')}
          </div>
        )}
      </div>

      <div className="tab-grid">
        {fields.map(([key, label]) => (
          <div className="form-group" key={key}>
            <label>{label}</label>
            <input type="text" name={key} value={ward[key] || ''} onChange={onChange} />
          </div>
        ))}
      </div>
    </div>
  )
}
