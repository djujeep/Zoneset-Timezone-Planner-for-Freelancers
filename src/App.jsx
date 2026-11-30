import { useState } from 'react'
import CityRow from './components/CityRow2.jsx'
import CitySearch from './components/CitySearch.jsx'
import Legend from './components/Legend.jsx'
import TimeToCheck from './components/TimeToCheck.jsx'
import SetupFlow from './components/SetupFlow2.jsx'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import DeadlineForm from './components/DeadlineForm.jsx'
import DeadlineList from './components/DeadlineList.jsx'
import AnalogClock from './components/AnalogClock.jsx'
import SkyBackdrop from './components/SkyBackdrop.jsx'
import Logo from './components/Logo.jsx'
import NoticeList from './components/NoticeList.jsx'
import ProfileCard from './components/ProfileCard.jsx'
import RolePicker from './components/RolePicker.jsx'
import { roleFor } from './data/roles.js'
import useNotices from './hooks/useNotices.js'
import useTheme from './hooks/useTheme.js'
import MenuDrawer, { MenuSection } from './components/MenuDrawer.jsx'
import { BellIcon, CalendarPlusIcon, ClockIcon, GlobeIcon, InfoIcon, ListIcon, MoonIcon, SunIcon, UserCircleIcon, WhatsappLogoIcon, XIcon } from '@phosphor-icons/react'
import useLocalStorage from './hooks/useLocalStorage.js'
import useNow from './hooks/useNow.js'
import useSky from './hooks/useSky.js'
import useWeather from './hooks/useWeather.js'
import { defaultProfile } from './data/defaultSettings.js'
import { describeWeather } from './utils/weatherLook.js'
import { formatDay, formatTime, minutesSinceMidnight, momentFromHomeTime } from './utils/time.js'

export default function App() {
  const now = useNow()
  const [profile, setProfile] = useLocalStorage('profile', defaultProfile)
  const { sky } = useSky(now, profile.homeZone)
  const [cities, setCities] = useLocalStorage('cities', [])
  const [checkTime, setCheckTime] = useState('')
  const [deadlines, setDeadlines] = useLocalStorage('deadlines', [])
  const [welcomed, setWelcomed] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [section, setSection] = useState('time') // which menu block is expanded
  const [addingCity, setAddingCity] = useState(false)
  const [addingDeadline, setAddingDeadline] = useState(false)
  const homeWeather = useWeather(profile.homeLat, profile.homeLon)
  const { resolved, setChoice } = useTheme()
  const notices = useNotices(profile, cities, deadlines, now)
  const [noticesOpen, setNoticesOpen] = useState(false)

  const addCity = (city) => {
    setCities((current) =>
      current.some((item) => item.id === city.id) ? current : [...current, city],
    )
  }
  const removeCity = (id) => setCities((current) => current.filter((item) => item.id !== id))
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
        heading="Let's set up your planner"
        line="A few quick questions so Zoneset fits the way you work. It takes about a minute."
        button="Get started"
        onContinue={() => setWelcomed(true)}
      />
    )
  }

  if (!profile.setupDone) {
    return (
      <SetupFlow
        onFinish={({ cities: chosen, ...answers }) => {
          setCities(chosen)
          setProfile({ ...profile, ...answers, setupDone: true })
        }}
      />
    )
  }

  const places = [
    { id: 'home', label: 'Your time zone', timeZone: profile.homeZone },
    ...cities.map((city) => ({
      id: String(city.id),
      label: city.name,
      timeZone: city.timeZone,
      countryCode: city.countryCode,
    })),
  ]
  const shownMoment = checkTime ? momentFromHomeTime(now, profile.homeZone, checkTime) : now
  const hour = Math.floor(minutesSinceMidnight(now, profile.homeZone) / 60)
  const greeting =
    hour < 5 ? 'Hello' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const homeLook = homeWeather ? describeWeather(homeWeather.code, homeWeather.isDay) : null

  const openMenu = (name) => {
    setSection(name)
    setMenuOpen(true)
  }
  const toggle = (name) => setSection(section === name ? '' : name)

  return (
    <main
      data-sky={sky}
      className="relative isolate min-h-dvh overflow-hidden px-4 py-5 text-sky-ink sm:px-8"
    >
      <SkyBackdrop sky={sky} />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10"
        style={{ backgroundColor: 'var(--sky-scrim)' }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-lg font-bold tracking-tight">
            <Logo size={34} className="rounded-lg shadow-md ring-1 ring-black/10" />
            Zoneset
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChoice(resolved === 'dark' ? 'light' : 'dark')}
              aria-label={resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="glass rounded-full p-3 text-ink transition hover:brightness-105"
            >
              {resolved === 'dark' ? (
                <SunIcon size={24} weight="bold" aria-hidden="true" />
              ) : (
                <MoonIcon size={24} weight="bold" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setNoticesOpen(true)
                notices.markAllRead()
              }}
              aria-label={`Notifications${notices.unread ? `, ${notices.unread} new` : ''}`}
              className="glass relative rounded-full p-3 text-ink transition hover:brightness-105"
            >
              <BellIcon size={24} weight="bold" aria-hidden="true" />
              {notices.unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-white">
                  {notices.unread}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => openMenu(section || 'time')}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="glass rounded-full p-3 text-ink transition hover:brightness-105"
            >
              <ListIcon size={24} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <header className="rise mt-6 flex items-center gap-5">
          <AnalogClock now={now} timeZone={profile.homeZone} size={104} />
          <div>
            <h1 className="text-xl font-semibold">
              {greeting}, {profile.name}
            </h1>
            <p className="mt-1">
              <span className="text-4xl font-semibold tabular-nums tracking-tight">
                {formatTime(now, profile.homeZone)}
              </span>{' '}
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

        {checkTime && (
          <p className="mt-4 text-sm">
            Showing every city at {checkTime}.{' '}
            <button type="button" onClick={() => setCheckTime('')} className="font-semibold underline">
              Back to now
            </button>
          </p>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7" aria-labelledby="cities-title">
            <div className="flex items-center justify-between gap-4">
              <h2 id="cities-title" className="text-lg font-semibold">
                Your cities
              </h2>
              <button
                type="button"
                onClick={() => setAddingCity(!addingCity)}
                aria-expanded={addingCity}
                className="glass rounded-full px-4 py-1.5 text-sm font-semibold text-ink"
              >
                {addingCity ? 'Close' : '+ Add city'}
              </button>
            </div>

            {addingCity && (
              <div className="glass pop-in mt-4 rounded-3xl p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <CitySearch
                    autoFocus
                    label="Where is your client?"
                    onSelect={(city) => {
                      addCity(city)
                      setAddingCity(false)
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setAddingCity(false)}
                    aria-label="Close"
                    className="rounded-full bg-white/80 p-2 ring-1 ring-black/5 transition hover:bg-white"
                  >
                    <XIcon size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <ul className="mt-4 space-y-4">
              <ProfileCard
                name={profile.name}
                role={profile.role}
                detail={profile.homeLabel || profile.homeZone}
                timeZone={profile.homeZone}
                now={now}
                shown={shownMoment}
                workStart={profile.workStart}
                workEnd={profile.workEnd}
                onEditRole={() => openMenu('role')}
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

            {cities.length === 0 && (
              <button
                type="button"
                onClick={() => setAddingCity(true)}
                className="mt-4 w-full rounded-3xl border border-dashed border-sky-muted/60 px-5 py-5 text-sm font-semibold transition hover:bg-white/20"
              >
                + Add your first client's city
              </button>
            )}
          </section>

          <section
            className="glass self-start rounded-3xl p-5 sm:p-6 lg:col-span-5"
            aria-labelledby="deadlines-title"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="deadlines-title" className="text-lg font-semibold">
                Deadlines
              </h2>
              <button
                type="button"
                onClick={() => setAddingDeadline(!addingDeadline)}
                aria-expanded={addingDeadline}
                className="rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold ring-1 ring-black/5 transition hover:bg-white"
              >
                {addingDeadline ? 'Close' : '+ Add'}
              </button>
            </div>

            {addingDeadline && (
              <div className="pop-in mt-4 rounded-2xl bg-white/50 p-4 ring-1 ring-black/5">
                <p className="text-sm text-muted">
                  Add a due date and see how much of your working time is left before it.
                </p>
                <DeadlineForm
                  places={places}
                  onAdd={(deadline) => {
                    addDeadline(deadline)
                    setAddingDeadline(false)
                  }}
                />
              </div>
            )}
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

      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)}>
        <div className="mb-3 flex items-center gap-3 rounded-2xl bg-white/70 p-3 ring-1 ring-black/5">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white"
            style={{ background: roleFor(profile.role).color }}
          >
            {Array.from((profile.name || '').trim())[0]?.toUpperCase() ?? '?'}
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold">{profile.name}</p>
            <p className="truncate text-sm text-muted">{profile.role || 'No role yet'}</p>
          </div>
        </div>
        <MenuSection title="Check a time" icon={ClockIcon} open={section === 'time'} onToggle={() => toggle('time')}>
          <TimeToCheck value={checkTime} onChange={setCheckTime} />
        </MenuSection>
        <MenuSection title="Your role" icon={UserCircleIcon} open={section === 'role'} onToggle={() => toggle('role')}>
          <RolePicker value={profile.role || ''} onChange={(role) => setProfile({ ...profile, role })} />
        </MenuSection>
        <MenuSection title="How to read the bars" icon={InfoIcon} open={section === 'legend'} onToggle={() => toggle('legend')}>
          <Legend />
        </MenuSection>
        <a
          href="https://whatsapp.com/channel/0029Vb9Zbl1L7UVSBebIoI15"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 font-semibold ring-1 ring-black/5 transition hover:bg-white"
        >
          <WhatsappLogoIcon size={22} weight="fill" aria-hidden="true" className="text-[#0f7f72]" />
          Follow Zoneset on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </MenuDrawer>

      <MenuDrawer open={noticesOpen} title="Notifications" onClose={() => setNoticesOpen(false)}>
        <NoticeList items={notices.items} />
      </MenuDrawer>
    </main>
  )
}
