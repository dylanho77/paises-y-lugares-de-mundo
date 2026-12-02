import { useState } from 'react'

export default function SafeImage({ src, alt, emoji }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="img-fallback" role="img" aria-label={alt}>
        <span>{emoji}</span>
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
