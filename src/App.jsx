import { useMemo, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Filters from './components/Filters.jsx'
import PlaceCard from './components/PlaceCard.jsx'
import CountryCard from './components/CountryCard.jsx'
import DetailModal from './components/DetailModal.jsx'
import Footer from './components/Footer.jsx'
import useFavorites from './hooks/useFavorites.js'
import { places, placeCategories } from './data/places.js'
import { countries, continents } from './data/countries.js'

const norm = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function App() {
  const { favorites, toggle } = useFavorites()
  const [query, setQuery] = useState('')
  const [onlyFavs, setOnlyFavs] = useState(false)
  const [category, setCategory] = useState('Todos')
  const [continent, setContinent] = useState('Todos')
  const [selected, setSelected] = useState(null)

  const q = norm(query.trim())

  const filteredPlaces = useMemo(
    () =>
      places.filter(
        (p) =>
          (category === 'Todos' || p.category === category) &&
          (!onlyFavs || favorites.includes(`p-${p.id}`)) &&
          (!q || norm(`${p.name} ${p.country} ${p.continent}`).includes(q)),
      ),
    [category, onlyFavs, favorites, q],
  )

  const filteredCountries = useMemo(
    () =>
      countries.filter(
        (c) =>
          (continent === 'Todos' || c.continent === continent) &&
          (!onlyFavs || favorites.includes(`c-${c.id}`)) &&
          (!q ||
            norm(`${c.name} ${c.continent} ${c.landmarks.join(' ')}`).includes(q)),
      ),
    [continent, onlyFavs, favorites, q],
  )

  return (
    <>
      <Navbar
        favCount={favorites.length}
        onShowFavorites={() => setOnlyFavs(true)}
      />
      <main>
        <Hero placesCount={places.length} countriesCount={countries.length} />

        <section id="explorar" className="section">
          <div className="container">
            <h2 className="section-title">Explorar</h2>
            <p className="section-sub">
              Busca por nombre, país o región. La búsqueda se aplica a lugares y países.
            </p>
            <div className="explore-bar">
              <input
                type="search"
                className="search"
                placeholder="Buscar: Japón, Alpes, Asia…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar lugares o países"
              />
              <button
                type="button"
                className={`chip ${onlyFavs ? 'active' : ''}`}
                aria-pressed={onlyFavs}
                onClick={() => setOnlyFavs((v) => !v)}
              >
                ♥ Solo favoritos ({favorites.length})
              </button>
            </div>
          </div>
        </section>

        <section id="lugares" className="section">
          <div className="container">
            <h2 className="section-title">Lugares más bellos</h2>
            <Filters
              options={placeCategories}
              value={category}
              onChange={setCategory}
              label="Filtrar lugares por categoría"
            />
            {filteredPlaces.length ? (
              <div className="grid">
                {filteredPlaces.map((p) => (
                  <PlaceCard
                    key={p.id}
                    place={p}
                    isFav={favorites.includes(`p-${p.id}`)}
                    onToggleFav={() => toggle(`p-${p.id}`)}
                    onOpen={() => setSelected({ type: 'place', data: p })}
                  />
                ))}
              </div>
            ) : (
              <p className="empty">No se encontraron lugares con esos filtros.</p>
            )}
          </div>
        </section>

        <section id="paises" className="section alt">
          <div className="container">
            <h2 className="section-title">Países más bellos</h2>
            <Filters
              options={continents}
              value={continent}
              onChange={setContinent}
              label="Filtrar países por continente"
            />
            {filteredCountries.length ? (
              <div className="grid">
                {filteredCountries.map((c) => (
                  <CountryCard
                    key={c.id}
                    country={c}
                    isFav={favorites.includes(`c-${c.id}`)}
                    onToggleFav={() => toggle(`c-${c.id}`)}
                    onOpen={() => setSelected({ type: 'country', data: c })}
                  />
                ))}
              </div>
            ) : (
              <p className="empty">No se encontraron países con esos filtros.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
      {selected && (
        <DetailModal item={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
