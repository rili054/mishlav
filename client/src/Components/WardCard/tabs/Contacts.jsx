export default function Contacts({ ward, onChange }) {
  const fields = [
    ['contact1Name', 'איש קשר 1 - שם'], ['contact1Phone', 'טלפון'],
    ['contact1Relation', 'קשר'], ['contact2Name', 'איש קשר 2 - שם'],
    ['contact2Phone', 'טלפון'], ['contact2Relation', 'קשר'],
    ['emergencyContact', 'איש קשר חירום'], ['emergencyPhone', 'טלפון חירום']
  ]
  return (
    <div className="tab-grid">
      {fields.map(([key, label]) => (
        <div className="form-group" key={key}>
          <label>{label}</label>
          <input type="text" name={key} value={ward[key] || ''} onChange={onChange} />
        </div>
      ))}
    </div>
  )
}
