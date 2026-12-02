export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <a href="#inicio" className="brand"><span className="brand-dot" />ORBE</a>
          <p className="muted small footer-text">
            Proyecto de React + Vite que celebra los lugares y países más bellos del planeta.
          </p>
        </div>
        <nav aria-label="Pie de página" className="footer-links">
          <a href="#lugares">Lugares</a>
          <a href="#paises">Países</a>
          <a href="#explorar">Explorar</a>
        </nav>
      </div>
      <div className="container footer-bottom muted small">
        © {new Date().getFullYear()} Orbe · Hecho con React y Vite
      </div>
    </footer>
  )
}
