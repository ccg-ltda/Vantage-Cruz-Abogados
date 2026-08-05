import { useEffect } from 'react'
import ContactForm from './ContactForm'

export default function ConsultationModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    document.body.classList.add('modal-open')
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null
  return (
    <div className="modal-overlay open" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>
        <h3 id="modal-title">Agendar consulta confidencial</h3>
        <p>Un socio se comunicará dentro de 24 horas hábiles. Sin costo, sin compromiso.</p>
        <ContactForm compact onSuccess={onClose} />
      </div>
    </div>
  )
}
