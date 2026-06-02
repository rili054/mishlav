export default function Residence({ ward, onChange }) {
  const fields = [
    ['city', 'עיר'], ['street', 'רחוב'], ['houseNumber', 'מספר בית'],
    ['apartment', 'דירה'], ['zip', 'מיקוד'], ['residenceType', 'סוג מגורים', 'select',
      ['דירה פרטית', 'בית אבות', 'דיור מוגן', 'אשפוז', 'אחר']]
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
