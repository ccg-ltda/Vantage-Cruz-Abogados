export default function Hero({ onConsultation }) {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-geo" aria-hidden="true">
          <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
            <line x1="700" y1="0" x2="1200" y2="500" stroke="#C9A227" strokeWidth="1" opacity="0.35" />
            <line x1="850" y1="0" x2="1200" y2="300" stroke="#C9A227" strokeWidth="1" opacity="0.25" />
            <line x1="600" y1="800" x2="1100" y2="200" stroke="#C9A227" strokeWidth="1" opacity="0.2" />
            <line x1="950" y1="800" x2="1200" y2="550" stroke="#C9A227" strokeWidth="1" opacity="0.3" />
            <circle cx="1080" cy="220" r="3" fill="#C9A227" opacity="0.6" />
            <circle cx="920" cy="480" r="2" fill="#C9A227" opacity="0.4" />
            <polygon points="750,50 1200,50 1200,420" fill="none" stroke="#C9A227" strokeWidth="0.75" opacity="0.15" />
          </svg>
        </div>
        <div className="hero-content">
          <span className="hero-eyebrow">Derecho Corporativo · Fusiones y Adquisiciones</span>
          <h1>Estructuramos las decisiones <em>que definen</em> el futuro de su empresa.</h1>
          <p className="hero-sub">Vantage & Cruz asesora a empresas medianas en M&A, contratos complejos y riesgo corporativo — con la misma rigurosidad de una firma grande y la cercanía de un equipo que responde directamente al gerente legal, no a un junior asignado.</p>
          <div className="hero-ctas">
            <button className="btn btn-hero-primary" onClick={onConsultation}>Agendar consulta confidencial</button>
            <a href="#practicas" className="btn btn-hero-secondary">Ver áreas de práctica</a>
          </div>
        </div>
      </section>
      <div className="metrics-bar">
        <div className="metrics-grid">
          <Metric value="17 años" label="Estructurando operaciones corporativas" />
          <Metric value="140+" label="Transacciones y fusiones cerradas" />
          <Metric value="96%" label="De mandatos cerrados sin litigio posterior" />
        </div>
      </div>
    </>
  )
}

function Metric({ value, label }) {
  return <div className="metric"><div className="metric-num">{value}</div><div className="metric-label">{label}</div></div>
}
