import VisitItem from './VisitItem'

export default function VisitsList({ visits }) {
  if (!visits.length) return <p style={{ color: '#9ca3af' }}>אין ביקורים מתועדים</p>
  return (
    <div>
      {visits.map((v, idx) => <VisitItem key={`${v.wardId}-${v.controllerId}-${v.date}-${idx}`} visit={v} />)}
    </div>
  )
}
