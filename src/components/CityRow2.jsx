import DayStrip from './DayStrip.jsx'
import {
  describePeriod,
  formatDay,
  formatTime,
  minutesSinceMidnight,
  offsetLabel,
  workSegments,
} from '../utils/time.js'

export default function CityRow({ name, detail, timeZone, now, homeZone, workStart, workEnd, onRemove }) {
  const minutes = minutesSinceMidnight(now, timeZone)
  const segments = workSegments(now, homeZone, timeZone, workStart, workEnd)
  return (
    <li className="grid gap-4 border-b border-rule py-5 md:grid-cols-12 md:items-center">
      <div className="md:col-span-4">
        <h2 className="text-base font-semibold">{name}</h2>
        {detail && <p className="text-sm text-muted">{detail}</p>}
        <p className="text-sm text-muted">{offsetLabel(now, timeZone)}</p>
        {onRemove && (
  <button
    type="button"
    onClick={onRemove}
    aria-label={`Remove ${name}`}
    className="mt-2 text-sm text-muted underline underline-offset-4 hover:text-ink"
  >
    Remove
  </button>
)}
      </div>

      <div className="md:col-span-3">
        <p className="text-2xl font-medium tabular-nums">{formatTime(now, timeZone)}</p>
        <p className="text-sm text-muted">{formatDay(now, timeZone)}</p>
        <p className="text-sm">{describePeriod(minutes)} there</p>
      </div>

      <div className="md:col-span-5">
       <DayStrip nowMinutes={minutes} segments={segments} />
      </div>
    </li>
  )
}