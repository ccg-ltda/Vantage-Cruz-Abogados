import ContactForm from './ContactForm'

export default function Contact() {
  return (
    <section className="bg-navy" id="contacto"><div className="container contact-wrap">
      <div className="reveal">
        <span className="eyebrow">Contacto</span>
        <h2 className="contact-title">Hable con un socio, no con un asistente</h2>
        <div className="confidential-banner"><span className="dot" />Toda comunicación inicial está protegida por acuerdo de confidencialidad.</div>
        <ContactInfo label="Teléfono" value={<a href="tel:+576015550192">+57 601 555 0192</a>} />
        <ContactInfo label="Correo" value={<a href="mailto:contacto@vantagecruz.com">contacto@vantagecruz.com</a>} />
        <ContactInfo label="Horario de atención" value="Lunes a viernes · 8:00 a.m. – 6:00 p.m." />
        <ContactInfo label="Oficina" value="Torre Corporativa Norte, Piso 14, Bogotá" />
      </div>
      <div className="form-card reveal"><h3>Solicitar diagnóstico confidencial</h3><ContactForm /></div>
    </div></section>
  )
}

function ContactInfo({ label, value }) {
  return <div className="contact-info-item"><div className="label">{label}</div><div className="value">{value}</div></div>
}
