import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">🚀 Crewmates</Link>
      <div className="nav-links">
        <Link to="/gallery">Gallery</Link>
        <Link to="/create">New Crewmate</Link>
      </div>
    </nav>
  )
}
