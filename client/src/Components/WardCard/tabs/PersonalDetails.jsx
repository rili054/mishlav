export default function PersonalDetails({ ward, onChange }) {
  const fields = [
    ['firstName', 'שם פרטי'], ['lastName', 'שם משפחה'], ['idNumber', 'ת.ז.'],
    ['birthDate', 'תאריך לידה', 'date'], ['gender', 'מין', 'select', ['זכר', 'נקבה']],
    ['phone', 'טלפון', 'tel'], ['email', 'אימייל', 'email']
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
