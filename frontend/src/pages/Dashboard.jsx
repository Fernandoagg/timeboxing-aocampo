import { Link } from 'react-router-dom'

function DashboardPage() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-card">
        <p className="eyebrow">Instantánea diaria</p>
        <h1>Tu enfoque de un vistazo</h1>
        <p className="muted-text">
          Sigue tus prioridades clave, controla distracciones y convierte tu agenda en un
          plan tangible con el planificador.
        </p>

        <div className="dashboard-stats">
          <div>
            <span className="stat-value">03</span>
            <span className="stat-label">Prioridades clave</span>
          </div>
          <div>
            <span className="stat-value">18</span>
            <span className="stat-label">Bloques de tiempo</span>
          </div>
          <div>
            <span className="stat-value">01</span>
            <span className="stat-label">Ritual de enfoque</span>
          </div>
        </div>

        <Link className="primary-btn" to="/planner">
          Abrir planificador
        </Link>
      </div>
    </section>
  )
}

export default DashboardPage
