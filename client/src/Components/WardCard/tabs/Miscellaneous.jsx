export default function Miscellaneous({ ward, onChange }) {
  return (
    <div className="tab-grid">
      {[['religion', 'דת'], ['nationality', 'לאום'], ['languages', 'שפות'], ['hobbies', 'תחביבים']].map(([key, label]) => (
        <div className="form-group" key={key}>
          <label>{label}</label>
          <input type="text" name={key} value={ward[key] || ''} onChange={onChange} />
        </div>
      ))}
      <div className="form-group" style={{ gridColumn: '1 / -1' }}>
        <label>הערות כלליות</label>
        <textarea name="generalNotes" value={ward.generalNotes || ''} onChange={onChange} rows={4} />
      </div>
    </div>
  )
}
