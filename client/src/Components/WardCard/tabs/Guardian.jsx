export default function Guardian({ ward, onChange }) {
  const fields = [
    ['guardianName', 'שם האפוטרופוס'], ['guardianId', 'ת.ז. אפוטרופוס'],
    ['guardianPhone', 'טלפון'], ['guardianEmail', 'אימייל'],
    ['guardianType', 'סוג אפוטרופסות', 'select', ['גוף', 'רכוש', 'גוף ורכוש']],
    ['appointmentDate', 'תאריך מינוי', 'date'], ['courtName', 'שם בית משפט'],
    ['caseNumber', 'מספר תיק']
  ]
  return (
    <div className="tab-grid">
      {fields.map(([key, label, type = 'text', options]) => (
        <div className="form-group" key={key}>
          <label>{label}</label>
          {type === 'select' ? (
            <select name={key} value={ward[key] || ''} onChange={onChange}>
              <option value="">בחר</option>
              {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input type={type} name={key} value={ward[key] || ''} onChange={onChange} />
          )}
        </div>
      ))}
    </div>
  )
}
