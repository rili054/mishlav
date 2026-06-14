export default function Banking({ ward, onChange }) {
  const fields = [
    ['bankName', 'שם בנק'], ['branchNumber', 'מספר סניף'], ['accountNumber', 'מספר חשבון'],
    ['accountOwner', 'שם בעל החשבון'], ['iban', 'IBAN'],
    ['balanceDayAppointment', 'יתרה ביום המינוי'], ['bankNotes', 'הערות', 'textarea']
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
