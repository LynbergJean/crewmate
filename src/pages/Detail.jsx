import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../supabase'
import './Detail.css'

export default function Detail() {
  const { id } = useParams()
  const [crewmate, setCrewmate] = useState(null)

  useEffect(() => {
    async function fetchCrewmate() {
      const { data } = await supabase.from('crewmates').select('*').eq('id', id).single()
      if (data) setCrewmate(data)
    }
    fetchCrewmate()
  }, [id])

  if (!crewmate) return <p className="loading">Loading...</p>

  return (
    <div className="detail-page">
      <div className="detail-card" style={{ borderColor: crewmate.color }}>
        <div className="detail-avatar" style={{ background: crewmate.color }}>🧑🚀</div>
        <h1>{crewmate.name}</h1>
        <div className="detail-info">
          <p><strong>Role:</strong> {crewmate.role}</p>
          <p><strong>Speed:</strong> {crewmate.speed} / 5</p>
          <p><strong>Color:</strong> <span className="color-dot" style={{ background: crewmate.color }} /></p>
          <p><strong>Joined:</strong> {new Date(crewmate.created_at).toLocaleDateString()}</p>
        </div>
        <div className="detail-actions">
          <Link to={`/edit/${crewmate.id}`} className="btn-primary">Edit Crewmate</Link>
          <Link to="/gallery" className="btn-secondary">Back to Gallery</Link>
        </div>
      </div>
    </div>
  )
}
