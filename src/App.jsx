import CityRow from './components/CityRow2.jsx'
import CitySearch from './components/CitySearch.jsx'
import Legend from './components/Legend.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import useNow from './hooks/useNow.js'
import useTheme from './hooks/useTheme.js'

const starterCities = [
  { id: 'lagos', name: 'Lagos', region: '', country: 'Nigeria', timeZone: 'Africa/Lagos' },
  { id: 'kyiv', name: 'Kyiv', region: '', country: 'Ukraine', timeZone: 'Europe/Kyiv' },
  {
    id: 'new-york',
    name: 'New York',
    region: 'New York',
    country: 'United States',
    timeZone: 'America/New_York',
  },
]

const homeZone = 'Africa/Lagos'
const workStart = '09:00'
const workEnd = '17:00'

export default function App() {
  const { choice, setChoice } = useTheme()
  const now = useNow()
  const [cities, setCities] = useLocalStorage('cities', starterCities)

  const addCity = (city) => {
    setCities((current) =>
      current.some((item) => item.id === city.id) ? current : [...current, city],
    )
  }
  const removeCity = (id) => {
  setCities((current) => current.filter((item) => item.id !== id))
}

  return (
    <main className="min-h-screen bg-surface p-6 text-ink">
      <h1 className="text-lg font-semibold">Time Zone Planner</h1>

      <div className="mt-4">
        <ThemeToggle choice={choice} onChange={setChoice} />
      </div>

      <div className="mt-6">
        <CitySearch onSelect={addCity} />
      </div>

      <Legend />

      <ul className="mt-6 max-w-4xl border-t border-rule">
        {cities.map((city) => (
          <CityRow
            key={city.id}
            name={city.name}
            detail={[city.region, city.country].filter(Boolean).join(', ')}
            timeZone={city.timeZone}
            now={now}
            homeZone={homeZone}
            workStart={workStart}
            workEnd={workEnd}
            onRemove={() => removeCity(city.id)}
          />
        ))}
      </ul>
    </main>
  )
}