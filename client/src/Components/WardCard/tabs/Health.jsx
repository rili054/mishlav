export default function Health({ ward, onChange }) {
  const fields = [
    ['hmo', 'קופת חולים', 'select', ['מכבי', 'כללית', 'לאומית', 'מאוחדת']],
    ['healthStatus', 'מצב בריאותי'], ['diagnoses', 'אבחנות', 'textarea'],
    ['medications', 'תרופות', 'textarea'], ['allergies', 'אלרגיות'],
    ['doctorName', 'שם רופא מטפל'], ['doctorPhone', 'טלפון רופא']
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
