import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <div className="home">
      <h1>🚀 Build Your Crew</h1>
      <p>Assemble your ultimate team of crewmates. Add, customize, and manage your crew!</p>
      <div className="home-buttons">
        <Link to="/create" className="btn-primary">Create a Crewmate</Link>
        <Link to="/gallery" className="btn-secondary">View Gallery</Link>
      </div>
    </div>
  )
}
