import { useEffect, useState } from 'react'

const links = [
  ['practicas', 'Áreas'],
  ['equipo', 'Equipo'],
  ['resultados', 'Resultados'],
  ['proceso', 'Proceso'],
  ['faq', 'Preguntas'],
]

export default function Header({ onConsultation }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const openConsultation = () => {
    setMenuOpen(false)
    onConsultation()
  }

  return (
    <>
      <header>
        <div className="container nav-wrap">
          <a href="#inicio" className="logo">Vantage <span>&</span> Cruz</a>
          <nav className="nav-links" aria-label="Navegación principal">
            {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="nav-cta">
            <a href="#contacto" className="btn btn-outline">Contacto</a>
            <button className="btn btn-primary" onClick={onConsultation}>Agendar consulta</button>
          </div>
          <button
            className="hamburger"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="Navegación móvil">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
        <button className="btn btn-primary mobile-consultation" onClick={openConsultation}>Agendar consulta confidencial</button>
      </nav>
    </>
  )
}
