import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import './Form.css'

const ROLES = ['Engineer', 'Medic', 'Pilot', 'Scientist', 'Security']
const SPEEDS = [1, 2, 3, 4, 5]
const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899']

export default function Edit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', role: '', speed: '', color: '' })

  useEffect(() => {
    async function fetchCrewmate() {
      const { data } = await supabase.from('crewmates').select('*').eq('id', id).single()
      if (data) setForm({ name: data.name, role: data.role, speed: data.speed, color: data.color })
    }
    fetchCrewmate()
  }, [id])

  const handleUpdate = async (e) => {
    e.preventDefault()
    await supabase.from('crewmates').update(form).eq('id', id)
    navigate('/gallery')
  }

  const handleDelete = async () => {
    await supabase.from('crewmates').delete().eq('id', id)
    navigate('/gallery')
  }

  const handleMaster = async () => {
    await supabase.from('crewmates').update({ mastered: true }).eq('id', id)
    navigate('/gallery')
  }

  return (
    <div className="form-page">
      <h1>Update Crewmate</h1>
      <form onSubmit={handleUpdate} className="crew-form">

        <label>Name</label>
        <input
          type="text"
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

        <button type="submit" className="submit-btn">Update Crewmate</button>
        <button type="button" className="master-btn" onClick={handleMaster}>⭐ Mark as Mastered</button>
        <button type="button" className="delete-btn" onClick={handleDelete}>Delete Crewmate</button>
      </form>
    </div>
  )
}
