import SafeImage from './SafeImage.jsx'
import FavButton from './FavButton.jsx'

export default function CountryCard({ country, isFav, onToggleFav, onOpen }) {
  return (
    <article className="card country-card" onClick={onOpen}>
      <div className="card-media">
        <SafeImage
          src={country.image}
          alt={`${country.name}: ${country.landmarks[0]}`}
          emoji={country.flag}
        />
        <span className="flag-badge" aria-hidden="true">{country.flag}</span>
        <FavButton active={isFav} onClick={onToggleFav} label={country.name} />
      </div>
      <div className="card-body">
        <h3>{country.name}</h3>
        <p className="muted small">{country.continent}</p>
        <ul className="landmarks">
          {country.landmarks.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <div className="tags">
          {country.tags.map((t) => (
            <span key={t} className="tag static">{t}</span>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-outline"
          onClick={(e) => {
            e.stopPropagation()
            onOpen()
          }}
        >
          Ver detalle →
        </button>
      </div>
    </article>
  )
}
