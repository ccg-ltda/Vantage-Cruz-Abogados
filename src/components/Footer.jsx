export default function Footer() {
  return (
    <footer><div className="container">
      <div className="footer-grid">
        <div><div className="footer-logo">Vantage & Cruz</div><p className="footer-summary">Derecho corporativo y M&A para empresas medianas que necesitan un socio, no un proveedor.</p></div>
        <FooterColumn title="Firma" links={[["#equipo", "Equipo"], ["#resultados", "Resultados"], ["#proceso", "Proceso"]]} />
        <FooterColumn title="Áreas" links={[["#practicas", "Fusiones y Adquisiciones"], ["#practicas", "Contratos Comerciales"], ["#practicas", "Compliance"]]} />
        <FooterColumn title="Legal" links={[["#", "Política de privacidad"], ["#", "Términos de uso"], ["#", "Aviso de confidencialidad"]]} />
      </div>
      <div className="footer-bottom"><span>© 2026 Vantage & Cruz Abogados. Todos los derechos reservados.</span><span>Registro profesional vigente ante el Consejo Superior de la Judicatura.</span></div>
    </div></footer>
  )
}

function FooterColumn({ title, links }) {
  return <div className="footer-col"><h4>{title}</h4>{links.map(([href, label]) => <a href={href} key={label}>{label}</a>)}</div>
}
