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
import { formatDay, formatTime, minutesSinceMidnight, momentFromHomeTime } from './utils/time.js'
import DeadlineForm from './components/DeadlineForm.jsx'
import DeadlineList from './components/DeadlineList.jsx'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import useWeather from './hooks/useWeather.js'
import { describeWeather } from './utils/weatherLook.js'
import useSky from './hooks/useSky.js'
import nightPhoto from './assets/sky/night.webp'
import morningPhoto from './assets/sky/morning.webp'
import dayPhoto from './assets/sky/day.webp'
import duskPhoto from './assets/sky/dusk.webp'
import AnalogClock from './components/AnalogClock.jsx'


const photos = { night: nightPhoto, morning: morningPhoto, day: dayPhoto, dusk: duskPhoto }
export default function App() {
  const { choice, setChoice } = useTheme()
  const now = useNow()
  const { sky } = useSky()
  const [profile, setProfile] = useLocalStorage('profile', defaultProfile)
  const [cities, setCities] = useLocalStorage('cities', [])
  const [checkTime, setCheckTime] = useState('')
  const [deadlines, setDeadlines] = useLocalStorage('deadlines', [])
  const [welcomed, setWelcomed] = useState(false)
  const homeWeather = useWeather(profile.homeLat, profile.homeLon)

  const addCity = (city) => {
    setCities((current) =>
      current.some((item) => item.id === city.id) ? current : [...current, city],
    )
  }
  const removeCity = (id) => {
  setCities((current) => current.filter((item) => item.id !== id))
}
const addDeadline = (deadline) => setDeadlines((current) => [...current, deadline])
const removeDeadline = (id) =>
  setDeadlines((current) => current.filter((item) => item.id !== id))
if (!welcomed) {
  return profile.setupDone ? (
    <WelcomeScreen
      heading={profile.name ? `Welcome back, ${profile.name}` : 'Welcome back'}
      line="Your cities and deadlines are right where you left them."
      button="Continue"
      autoContinueMs={2500}
      onContinue={() => setWelcomed(true)}
    />
  ) : (
    <WelcomeScreen
      heading="Welcome"
      line="A few quick questions so the app fits the way you work. It takes about a minute."
      button="Get started"
      onContinue={() => setWelcomed(true)}
    />
  )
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

const places = [
  { id: 'home', label: 'Your time zone', timeZone: profile.homeZone },
  ...cities.map((city) => ({ id: String(city.id), label: city.name, timeZone: city.timeZone, countryCode: city.countryCode, })),
]
const shownMoment = checkTime
  ? momentFromHomeTime(now, profile.homeZone, checkTime)
  : now
const hour = Math.floor(minutesSinceMidnight(now, profile.homeZone) / 60)
const greeting =
  hour < 5 ? 'Hello' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const homeLook = homeWeather ? describeWeather(homeWeather.code, homeWeather.isDay) : null
   return (
    <main data-sky={sky} className="relative isolate min-h-screen overflow-hidden px-4 py-6 text-sky-ink sm:px-8">
  <div aria-hidden="true" className="absolute inset-0 -z-20 bg-cover bg-center"
       style={{ backgroundImage: `url(${photos[sky]})` }} />
  <div aria-hidden="true" className="absolute inset-0 -z-10"
       style={{ backgroundColor: 'var(--sky-scrim)' }} />
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center gap-4">
  <AnalogClock now={now} timeZone={profile.homeZone} size={88} />
  <div>
    <h1 className="text-xl font-semibold">
      {greeting}, {profile.name}
    </h1>
    <p className="mt-1">
      <span className="text-3xl font-semibold tabular-nums">{formatTime(now, profile.homeZone)}</span>{' '}
      <span className="text-sky-muted">{formatDay(now, profile.homeZone)}</span>
    </p>
    <p className="text-sky-muted">{profile.homeLabel || profile.homeZone}</p>
    {homeLook && (
      <p className="mt-1 flex items-center gap-2">
        <homeLook.Icon size={20} aria-hidden="true" />
        {homeWeather.temperature}°C, {homeLook.label}
      </p>
    )}
  </div>
</header>

        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <section className="lg:col-span-7" aria-labelledby="cities-title">
            <h2 id="cities-title" className="text-lg font-semibold">
              Your cities
            </h2>
            <p className="mt-1 text-muted">
              Add a city to see how your day lines up with theirs.
            </p>

            <div className="mt-5">
              <CitySearch onSelect={addCity} />
            </div>
            <TimeToCheck value={checkTime} onChange={setCheckTime} />
            <Legend />

            {cities.length === 0 && (
              <p className="mt-6 text-muted">
                No cities yet. Search above to add your first one. Your own time is shown below.
              </p>
            )}

            <ul className="mt-6 border-t border-rule">
              <CityRow
                name="You"
                detail={profile.homeLabel || profile.homeZone}
                timeZone={profile.homeZone}
                now={shownMoment}
                homeZone={profile.homeZone}
                workStart={profile.workStart}
                workEnd={profile.workEnd}
                latitude={profile.homeLat}
                longitude={profile.homeLon}
              />

              {cities.map((city) => (
                <CityRow
                  key={city.id}
                  name={city.name}
                  detail={[city.region, city.country].filter(Boolean).join(', ')}
                  timeZone={city.timeZone}
                  now={shownMoment}
                  homeZone={profile.homeZone}
                  workStart={profile.workStart}
                  workEnd={profile.workEnd}
                  onRemove={() => removeCity(city.id)}
                  latitude={city.latitude}
                  longitude={city.longitude}
                />
              ))}
            </ul>
          </section>

          <section className="lg:col-span-5" aria-labelledby="deadlines-title">
            <h2 id="deadlines-title" className="text-lg font-semibold">
              Deadlines
            </h2>
            <p className="mt-1 text-muted">
              Add a due date and see how much of your working time is left before it.
            </p>
            <DeadlineForm places={places} onAdd={addDeadline} />
            <DeadlineList
              deadlines={deadlines}
              homeZone={profile.homeZone}
              now={now}
              onRemove={removeDeadline}
              workStart={profile.workStart}
              workEnd={profile.workEnd}
            />
          </section>
        </div>
      </div>
    </main>
  )
}