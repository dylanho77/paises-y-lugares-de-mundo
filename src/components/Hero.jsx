export default function Hero({ placesCount, countriesCount }) {
  return (
    <section id="inicio" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-content">
        <span className="eyebrow">Guía visual del planeta</span>
        <h1>
          Los lugares y países <br />
          más <span className="accent">bellos</span> del mundo
        </h1>
        <p className="hero-sub">
          Una selección curada de destinos que cortan el aliento: montañas,
          costas, ciudades milenarias y naciones que lo tienen todo.
        </p>
        <div className="hero-actions">
          <a href="#explorar" className="btn btn-primary">Explorar ahora</a>
          <a href="#paises" className="btn btn-ghost">Ver países</a>
        </div>
        <ul className="hero-stats">
          <li><strong>{placesCount}</strong> lugares</li>
          <li><strong>{countriesCount}</strong> países</li>
          <li><strong>4</strong> continentes</li>
        </ul>
      </div>
    </section>
  )
}
