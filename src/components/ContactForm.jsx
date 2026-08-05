import { needOptions } from '../data/content'

export default function ContactForm({ compact = false, onSuccess }) {
  const submit = (event) => {
    event.preventDefault()
    window.alert('Solicitud recibida. Un socio se comunicará dentro de 24 horas hábiles.')
    event.currentTarget.reset()
    onSuccess?.()
  }

  return (
    <form onSubmit={submit}>
      <Field id={compact ? 'modal-name' : 'contact-name'} label="Nombre completo" placeholder="Nombre y apellido" />
      {!compact && <Field id="contact-company" label="Empresa" placeholder="Nombre de la empresa" />}
      <Field id={compact ? 'modal-phone' : 'contact-phone'} label="Teléfono" type="tel" placeholder="+57 300 000 0000" />
      <div className="form-group">
        <label htmlFor={compact ? 'modal-need' : 'contact-need'}>Tipo de necesidad</label>
        <select id={compact ? 'modal-need' : 'contact-need'} name="necesidad" required defaultValue="">
          <option value="" disabled>Seleccione una opción</option>
          {needOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <button type="submit" className="btn btn-primary form-submit">{compact ? 'Enviar solicitud' : 'Solicitar diagnóstico confidencial'}</button>
    </form>
  )
}

function Field({ id, label, type = 'text', placeholder }) {
  return <div className="form-group"><label htmlFor={id}>{label}</label><input id={id} name={id} type={type} required placeholder={placeholder} /></div>
}
