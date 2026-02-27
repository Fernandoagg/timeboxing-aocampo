import { Fragment } from 'react'

const HOURS = Array.from({ length: 19 }, (_, index) => index + 5) // 5 a. m. - 11 p. m.

function formatHour(hour) {
  const period = hour >= 12 ? 'p. m.' : 'a. m.'
  const displayHour = hour % 12 || 12
  return `${displayHour} ${period}`
}

function PlannerPage() {
  return (
    <section className="planner-page">
      <div className="planner-card">
        <header className="planner-header">
          <div>
            <p className="eyebrow">Ritual de timeboxing</p>
            <h1>Planificador diario de timeboxing</h1>
          </div>
          <label className="date-field">
            Fecha
            <input type="date" />
          </label>
        </header>

        <div className="planner-columns">
          <div className="planner-column priorities">
            <section>
              <h2>Prioridades principales</h2>
              <div className="priority-list">
                {[1, 2, 3].map((item) => (
                  <input key={item} type="text" placeholder={`Enfoque #${item}`} />
                ))}
              </div>
            </section>

            <section>
              <h2>Descarga mental</h2>
              <textarea className="brain-dump" placeholder="Captura ideas, pendientes y pensamientos."></textarea>
            </section>
          </div>

          <div className="planner-column schedule">
            <div className="time-grid">
              <div className="time-grid-head">Hora</div>
              <div className="time-grid-head">:00</div>
              <div className="time-grid-head">:30</div>

              {HOURS.map((hour) => (
                <Fragment key={hour}>
                  <div className="time-grid-hour">{formatHour(hour)}</div>
                  <div className="time-grid-cell" aria-label="00 minutos" />
                  <div className="time-grid-cell" aria-label="30 minutos" />
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlannerPage
