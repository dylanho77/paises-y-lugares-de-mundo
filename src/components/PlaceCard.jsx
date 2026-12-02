import SafeImage from './SafeImage.jsx'
import FavButton from './FavButton.jsx'

export default function PlaceCard({ place, isFav, onToggleFav, onOpen }) {
  return (
    <article className="card">
      <div className="card-media">
        <SafeImage src={place.image} alt={place.name} emoji={place.emoji} />
        <span className="tag">{place.category}</span>
        <FavButton active={isFav} onClick={onToggleFav} label={place.name} />
      </div>
      <div className="card-body">
        <h3>{place.name}</h3>
        <p className="muted small">📍 {place.country}</p>
        <p className="desc">{place.description}</p>
        <button type="button" className="btn btn-outline" onClick={onOpen}>
          Ver detalle →
        </button>
      </div>
    </article>
  )
}
