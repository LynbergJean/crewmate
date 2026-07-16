import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Form.css'

const ROLES = ['Engineer', 'Medic', 'Pilot', 'Scientist', 'Security']
const SPEEDS = [1, 2, 3, 4, 5]
const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899']

export default function Create() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', role: '', speed: '', color: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.role || !form.speed || !form.color) return

    await supabase.from('crewmates').insert([form])
    navigate('/gallery')
  }

  return (
    <div className="form-page">
      <h1>Create a Crewmate</h1>
      <form onSubmit={handleSubmit} className="crew-form">

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter crewmate name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label>Role</label>
        <div className="option-group">
          {ROLES.map((r) => (
            <button
              type="button"
              key={r}
              className={form.role === r ? 'option selected' : 'option'}
              onClick={() => setForm({ ...form, role: r })}
            >
              {r}
            </button>
          ))}
        </div>

        <label>Speed (1–5)</label>
        <div className="option-group">
          {SPEEDS.map((s) => (
            <button
              type="button"
              key={s}
              className={form.speed === s ? 'option selected' : 'option'}
              onClick={() => setForm({ ...form, speed: s })}
            >
              {s}
            </button>
          ))}
        </div>

        <label>Color</label>
        <div className="option-group">
          {COLORS.map((c) => (
            <button
              type="button"
              key={c}
              className={form.color === c ? 'color-btn selected' : 'color-btn'}
              style={{ background: c }}
              onClick={() => setForm({ ...form, color: c })}
            />
          ))}
        </div>

        <button type="submit" className="submit-btn">Create Crewmate</button>
      </form>
    </div>
  )
}
