import { CalendarPlusIcon, TrashIcon } from '@phosphor-icons/react'
import DayStrip from './DayStrip.jsx'
import AnalogClock from './AnalogClock.jsx'
import ClockChangeNote from './ClockChangeNote.jsx'
import AvailabilityMessage from './AvailabilityMessage.jsx'
import useWeather from '../hooks/useWeather.js'
import { describeWeather } from '../utils/weatherLook.js'
import {
  describePeriod,
  formatDay,
  formatMinutes,
  formatTime,
  minutesSinceMidnight,
  googleCalendarUrl,
  offsetLabel,
  sharedHours,
  workSegments,
} from '../utils/time.js'

const pill =
  'inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-medium text-ink ring-1 ring-black/5 transition hover:bg-white'

export default function CityRow({ name, detail, timeZone, now, homeZone, workStart, workEnd, latitude, longitude, onRemove }) {
  const minutes = minutesSinceMidnight(now, timeZone)
  const weather = useWeather(latitude, longitude)
  const look = weather ? describeWeather(weather.code, weather.isDay) : null
  const segments = workSegments(now, homeZone, timeZone, workStart, workEnd)
  const shared = sharedHours(now, homeZone, timeZone, workStart, workEnd)
  const isHome = timeZone === homeZone

  const sharedText =
    shared.home.length === 0
      ? 'No shared hours'
      : `Shared: ${shared.home
          .map((part) => `${formatMinutes(part.start)} to ${formatMinutes(part.end)}`)
          .join(' and ')}, your time`

  const availabilityText = `I'm available ${segments
    .map((part) => `${formatMinutes(part.start)} to ${formatMinutes(part.end)}`)
    .join(' and ')} your time (${name}, ${offsetLabel(now, timeZone)}).`

  const firstShared = shared.city[0]
  const calendarUrl = firstShared
    ? googleCalendarUrl({
        title: `Work with ${name}`,
        details: `Shared working hours with ${name}.`,
        timeZone,
        date: now,
        start: firstShared.start,
        end: firstShared.end,
      })
    : ''

  return (
    <li className="glass rise rounded-3xl p-5 sm:p-6">
      <div className="grid items-center gap-5 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="flex justify-center sm:justify-start">
          <AnalogClock now={now} timeZone={timeZone} size={96} />
        </div>

        <div>
          <h2 className="text-base font-semibold">{name}</h2>
          <p className="text-3xl font-semibold tabular-nums tracking-tight">
            {formatTime(now, timeZone)}
          </p>
          {detail && <p className="text-sm text-muted">{detail}</p>}
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="rounded-full bg-day px-2.5 py-0.5 font-medium">
              {describePeriod(minutes)} there
            </span>
            {look && (
              <span className="flex items-center gap-1.5">
                <look.Icon size={18} aria-hidden="true" />
                {weather.temperature}°C, {look.label}
              </span>
            )}
          </p>
          <p className="mt-1 text-sm text-muted">
            {formatDay(now, timeZone)} · {offsetLabel(now, timeZone)}
          </p>
          <ClockChangeNote name={name} timeZone={timeZone} homeZone={homeZone} now={now} />
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <DayStrip nowMinutes={minutes} segments={segments} overlap={shared.city} />
          {!isHome && (
            <div className="mt-3">
              <p className="text-sm font-medium">{sharedText}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <AvailabilityMessage name={name} text={availabilityText} />
                {calendarUrl && (
                  <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className={pill}>
                    <CalendarPlusIcon size={16} aria-hidden="true" />
                    Add to Google Calendar
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {onRemove && (
                  <button
                    type="button"
                    onClick={onRemove}
                    aria-label={`Remove ${name}`}
                    className={`${pill} text-muted`}
                  >
                    <TrashIcon size={16} aria-hidden="true" />
                    Remove
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}
