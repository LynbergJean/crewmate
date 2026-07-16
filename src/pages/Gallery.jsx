import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabase'
import './Gallery.css'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function Gallery() {
  const [crewmates, setCrewmates] = useState([])
  const [display, setDisplay] = useState([])
  const [shuffled, setShuffled] = useState(false)

  useEffect(() => {
    async function fetchCrewmates() {
      const { data } = await supabase
        .from('crewmates')
        .select('*')
        .eq('mastered', false)
        .order('created_at', { ascending: false })
      if (data) {
        setCrewmates(data)
        setDisplay(data)
      }
    }
    fetchCrewmates()
  }, [])

  const handleShuffle = () => {
    setDisplay(shuffle(crewmates))
    setShuffled(true)
  }

  const handleReset = () => {
    setDisplay(crewmates)
    setShuffled(false)
  }

  const total = crewmates.length
  const roleCounts = crewmates.reduce((acc, c) => {
    acc[c.role] = (acc[c.role] || 0) + 1
    return acc
  }, {})

  return (
    <div className="gallery">
      <h1>Your Crew</h1>

      {total > 0 && (
        <div className="stats-box">
          <h2>📊 Crew Stats</h2>
          <p>Total active crewmates: <strong>{total}</strong></p>
          <div className="role-stats">
            {Object.entries(roleCounts).map(([role, count]) => (
              <span key={role} className="stat-pill">
                {role}: {Math.round((count / total) * 100)}%
              </span>
            ))}
          </div>
        </div>
      )}

      {crewmates.length === 0 ? (
        <div className="empty">
          <p>No crewmates yet!</p>
          <Link to="/create" className="btn-primary">Create your first crewmate</Link>
        </div>
      ) : (
        <>
          <div className="gallery-controls">
            <button onClick={shuffled ? handleReset : handleShuffle} className="shuffle-btn">
              {shuffled ? '↺ Reset Order' : '🔀 Shuffle'}
            </button>
          </div>
          <div className="crew-grid">
            {display.map((c) => (
              <Link to={`/crewmate/${c.id}`} key={c.id} className="crew-card" style={{ borderColor: c.color }}>
                <div className="crew-avatar" style={{ background: c.color }}>🧑‍🚀</div>
                <h3>{c.name}</h3>
                <p>Role: {c.role}</p>
                <p>Speed: {c.speed}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
