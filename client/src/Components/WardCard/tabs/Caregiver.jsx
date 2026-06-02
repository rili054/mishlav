export default function Caregiver({ ward, onChange }) {
  const fields = [
    ['caregiverName', 'שם המטפל'], ['caregiverRole', 'תפקיד'],
    ['caregiverPhone', 'טלפון'], ['caregiverAgency', 'סוכנות / ארגון'],
    ['caregiverHours', 'שעות טיפול'], ['caregiverNotes', 'הערות', 'textarea']
  ]
  return (
    <div className="tab-grid">
      {fields.map(([key, label, type = 'text']) => (
        <div className="form-group" key={key}>
          <label>{label}</label>
          {type === 'textarea'
            ? <textarea name={key} value={ward[key] || ''} onChange={onChange} rows={3} />
            : <input type="text" name={key} value={ward[key] || ''} onChange={onChange} />
          }
        </div>
      ))}
    </div>
  )
}
