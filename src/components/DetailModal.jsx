import { useEffect } from 'react'
import SafeImage from './SafeImage.jsx'

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const isPlace = item.type === 'place'
  const d = item.data

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={d.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <div className="modal-media">
          <SafeImage
            src={d.image}
            alt={isPlace ? d.name : `${d.name}: ${d.landmarks[0]}`}
            emoji={isPlace ? d.emoji : d.flag}
          />
        </div>
        <div className="modal-body">
          <span className="eyebrow">{isPlace ? d.category : 'País'}</span>
          <h2>{!isPlace && <span aria-hidden="true">{d.flag} </span>}{d.name}</h2>
          <p className="muted">{isPlace ? `📍 ${d.country}` : d.continent}</p>
          <p>{d.description}</p>
          <dl className="facts">
            <div><dt>Continente</dt><dd>{d.continent}</dd></div>
            <div><dt>Mejor época</dt><dd>{d.bestTime}</dd></div>
            {!isPlace && (
              <div><dt>Lugares emblemáticos</dt><dd>{d.landmarks.join(' · ')}</dd></div>
            )}
          </dl>
          <p className="highlight">✦ {d.highlight}</p>
        </div>
      </div>
    </div>
  )
}
