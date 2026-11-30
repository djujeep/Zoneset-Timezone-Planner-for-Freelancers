import AnalogClock from './AnalogClock.jsx'
import { formatTime } from '../utils/time.js'

// A small glass pill with a mini clock: one glance at a city's time.
export default function CityChip({ name, timeZone, now, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass flex shrink-0 items-center gap-3 rounded-full py-2 pl-2 pr-5 text-left transition hover:-translate-y-0.5"
    >
      <AnalogClock now={now} timeZone={timeZone} size={44} />
      <span>
        <span className="block text-sm font-semibold leading-tight">{name}</span>
        <span className="block text-lg font-semibold leading-tight tabular-nums">
          {formatTime(now, timeZone)}
        </span>
      </span>
    </button>
  )
}
