export default function Navbar({ favCount, onShowFavorites }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#inicio" className="brand">
          <span className="brand-dot" />
          ORBE
        </a>
        <nav className="nav-links" aria-label="Principal">
          <a href="#lugares">Lugares</a>
          <a href="#paises">Países</a>
          <a href="#explorar">Explorar</a>
        </nav>
        <a href="#explorar" className="nav-fav" onClick={onShowFavorites}>
          ♥ <span className="nav-fav-text">Favoritos</span>
          <span className="badge">{favCount}</span>
        </a>
      </div>
    </header>
  )
}
