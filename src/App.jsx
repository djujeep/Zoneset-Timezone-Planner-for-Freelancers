import CityRow from './components/CityRow2.jsx'
import CitySearch from './components/CitySearch.jsx'
import Legend from './components/Legend.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import useNow from './hooks/useNow.js'
import useTheme from './hooks/useTheme.js'
import SetupFlow from './components/SetupFlow2.jsx'
import { defaultProfile } from './data/defaultSettings.js'


const homeZone = 'Africa/Lagos'
const workStart = '09:00'
const workEnd = '17:00'

export default function App() {
  const { choice, setChoice } = useTheme()
  const now = useNow()
  const [profile, setProfile] = useLocalStorage('profile', defaultProfile)
  const [cities, setCities] = useLocalStorage('cities', [])

  const addCity = (city) => {
    setCities((current) =>
      current.some((item) => item.id === city.id) ? current : [...current, city],
    )
  }
  const removeCity = (id) => {
  setCities((current) => current.filter((item) => item.id !== id))
}
   if (!profile.setupDone) {
     return (
       <SetupFlow
         theme={choice}
         onThemeChange={setChoice}
         onFinish={({ cities: chosen, ...answers }) => {
           setCities(chosen)
           setProfile({ ...profile, ...answers, setupDone: true })
         }}
       />
     )
   }

  return (
    <main className="min-h-screen bg-surface p-6 text-ink">
      <h1 className="text-lg font-semibold">Time Zone Planner</h1>
      <p className='mt-1 text-muted'>Welcome, {profile.name}</p>

      <div className="mt-4">
        <ThemeToggle choice={choice} onChange={setChoice} />
      </div>

      <div className="mt-6">
        <CitySearch onSelect={addCity} />
      </div>

      <Legend />
      {cities.length === 0 && (
     <p className="mt-6 text-muted">No cities yet. Search above to add one.</p>
   )}
      <ul className="mt-6 max-w-4xl border-t border-rule">
        {cities.map((city) => (
          <CityRow
            key={city.id}
            name={city.name}
            detail={[city.region, city.country].filter(Boolean).join(', ')}
            timeZone={city.timeZone}
            now={now}
            homeZone={profile.homeZone}
            workStart={profile.workStart}
            workEnd={profile.workEnd}
            onRemove={() => removeCity(city.id)}
          />
        ))}
      </ul>
    </main>
  )
}