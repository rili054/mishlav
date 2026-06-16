import { useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()
  
  return (
    <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
      <h1 style={{ fontSize: '5rem', color: '#e5e7eb' }}>404</h1>
      <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>הדף לא נמצא</p>
      <button className="btn-primary" onClick={() => navigate(-1)}>חזרה</button>
    </div>
  )
}
