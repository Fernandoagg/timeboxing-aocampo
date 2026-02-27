import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/dashboard')
  }

  return (
    <section className="login-page">
      <div className="auth-card">
        <p className="eyebrow">Timeboxing • Enfócate mejor</p>
        <h1>Bienvenido de nuevo</h1>
        <p className="muted-text">Inicia sesión para diseñar tu día con intención.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Correo electrónico
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="tu@ejemplo.com"
              required
            />
          </label>

          <label>
            Contraseña
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </label>

          <button type="submit" className="primary-btn">
            Entrar al panel
          </button>
        </form>

        <p className="muted-text">
          ¿Eres nuevo? <Link to="/dashboard">Omitir por ahora →</Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPage
