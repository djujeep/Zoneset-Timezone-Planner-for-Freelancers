import { useState } from 'react'
import useCitySearch from '../hooks/useCitySearch.js'

export default function CitySearch({ onSelect, label = 'Add a city', autoFocus = false }) {
  const [query, setQuery] = useState('')
  const { status, results } = useCitySearch(query)

  const choose = (city) => {
    onSelect(city)
    setQuery('')
  }

  return (
    <div className="max-w-md">
      <label htmlFor="city-search" className="text-sm font-medium">
        {label}
      </label>
      <input
        id="city-search"
        autoFocus={autoFocus}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type a city, for example Lisbon"
        autoComplete="off"
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.preventDefault()
        }}
        className="mt-2 w-full rounded-xl bg-white/80 px-4 py-2.5 text-base ring-1 ring-black/10 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
      />

      <div aria-live="polite" className="mt-2 text-sm">
        {status === 'loading' && <p className="text-muted">Searching</p>}
        {status === 'error' && (
          <p>The search is not available right now. Check your connection and try again.</p>
        )}
        {status === 'done' && results.length === 0 && (
          <p className="text-muted">No cities found. Check the spelling.</p>
        )}
      </div>

      {status === 'done' && results.length > 0 && (
        <ul className="mt-2 overflow-hidden rounded-2xl bg-white/90 ring-1 ring-black/10">
          {results.map((city) => (
            <li key={city.id} className="border-b border-rule last:border-b-0">
              <button
                type="button"
                onClick={() => choose(city)}
                className="w-full px-4 py-2.5 text-left transition hover:bg-day"
              >
                <span className="block font-medium">{city.name}</span>
                <span className="block text-sm text-muted">
                  {[city.region, city.country].filter(Boolean).join(', ')}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
