export default function Guardian({ ward, onChange }) {
  const fields = [
    ['typeOrdain', 'סוג אפוטרופסות', 'select', ['גוף', 'רכוש', 'גוף ורכוש']],
    ['ordainDate', 'תאריך מינוי', 'date'],
    ['isTemporary', 'זמני', 'select', ['true', 'false']],
    ['inspector', 'מפקח'],
    ['attorney', 'עורך דין'],
    ['courtCase', 'מספר תיק'],
    ['courtName', 'שם בית משפט'],
  ]
  return (
    <div className="tab-grid">
      {fields.map(([key, label, type = 'text', options]) => (
        <div className="form-group" key={key}>
          <label>{label}</label>
          {type === 'select' ? (
            <select name={key} value={ward[key] ?? ''} onChange={onChange}>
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
