import CityRow from './components/CityRow2.jsx'
import CitySearch from './components/CitySearch.jsx'
import Legend from './components/Legend.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import useNow from './hooks/useNow.js'
import useTheme from './hooks/useTheme.js'
import SetupFlow from './components/SetupFlow2.jsx'
import { defaultProfile } from './data/defaultSettings.js'
import { useState } from 'react'
import TimeToCheck from './components/TimeToCheck.jsx'
import { momentFromHomeTime } from './utils/time.js'


export default function App() {
  const { choice, setChoice } = useTheme()
  const now = useNow()
  const [profile, setProfile] = useLocalStorage('profile', defaultProfile)
  const [cities, setCities] = useLocalStorage('cities', [])
  const [checkTime, setCheckTime] = useState('')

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

const shownMoment = checkTime
  ? momentFromHomeTime(now, profile.homeZone, checkTime)
  : now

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
           <TimeToCheck value={checkTime} onChange={setCheckTime} />
      <Legend />
      {cities.length === 0 && (
     <p className="mt-6 text-muted">No cities yet. Search above to add one.</p>
   )}
      <ul className="mt-6 max-w-4xl border-t border-rule">
        {cities.map((city) => (
                  <CityRow
          name="You"
          detail={profile.homeLabel || profile.homeZone}
          timeZone={profile.homeZone}
          now={shownMoment}
          homeZone={profile.homeZone}
          workStart={profile.workStart}
          workEnd={profile.workEnd}
        />
        ))}
      </ul>
    </main>
  )
}