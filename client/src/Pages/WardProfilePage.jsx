import { useParams } from 'react-router-dom'
import WardCard from '../Components/WardCard/WardCard'

export default function WardProfilePage() {
  const { id } = useParams()

  return (
    <div style={{ padding: '1.5rem' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#1e3a5f' }}>
        פרופיל אשל"א
      </h1>
      <WardCard wardId={id} />
    </div>
  )
}
