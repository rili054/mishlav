export default function NationalInsurance({ ward, onChange }) {
  const fields = [
    ['biNumber', 'מספר ביטוח לאומי'], ['biStatus', 'סטטוס', 'select', ['זכאי', 'לא זכאי', 'בבדיקה']],
    ['disabilityAllowance', 'קצבת נכות'], ['ageAllowance', 'קצבת זקנה'],
    ['dependentsAllowance', 'קצבת שאירים'], ['biNotes', 'הערות', 'textarea']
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
          ) : type === 'textarea' ? (
            <textarea name={key} value={ward[key] || ''} onChange={onChange} rows={3} />
          ) : (
            <input type="text" name={key} value={ward[key] || ''} onChange={onChange} />
          )}
        </div>
      ))}
    </div>
  )
}
