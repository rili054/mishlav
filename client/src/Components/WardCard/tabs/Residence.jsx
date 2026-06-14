export default function Residence({ ward, onChange }) {
  const fields = [
    ['typeResidence', 'סוג מגורים', 'select', ['דירה פרטית', 'בית אבות', 'דיור מוגן', 'אשפוז', 'אחר']],
    ['nameInstitution', 'שם המוסד'], ['city', 'עיר'], ['street', 'רחוב'],
    ['houseNumber', 'מספר בית'], ['apartment', 'דירה'], ['zip', 'מיקוד'], ['address', 'כתובת מלאה']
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
