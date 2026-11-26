import { awakeHours } from '../data/defaultSettings.js'

const MINUTES_IN_DAY = 1440
const toPercent = (minutes) => `${(minutes / MINUTES_IN_DAY) * 100}%`

const TICKS = [
  { minutes: 0, label: '12 am' },
  { minutes: 360, label: '6 am' },
  { minutes: 720, label: '12 pm' },
  { minutes: 1080, label: '6 pm' },
  { minutes: 1440, label: '12 am' },
]

function shiftFor(index) {
  if (index === 0) return 'none'
  if (index === TICKS.length - 1) return 'translateX(-100%)'
  return 'translateX(-50%)'
}

export default function DayStrip({ nowMinutes, segments = [], overlap = [] }) {
  return (
    <div aria-hidden="true">
      <div className="relative h-4 rounded-full bg-night">
        <div className="absolute inset-0 overflow-hidden rounded-full">
          <div
            className="absolute inset-y-0 bg-day"
            style={{
              left: toPercent(awakeHours.start),
              width: toPercent(awakeHours.end - awakeHours.start),
            }}
          />
          {segments.map((segment) => (
            <div
              key={segment.start}
              className="absolute inset-y-0 bg-work/60"
              style={{
                left: toPercent(segment.start),
                width: toPercent(segment.end - segment.start),
              }}
            />
          ))}
          {overlap.map((part) => (
            <div
              key={part.start}
              className="absolute inset-y-0 bg-brass"
              style={{
                left: toPercent(part.start),
                width: toPercent(part.end - part.start),
              }}
            />
          ))}
        </div>

        <div
          className="absolute -inset-y-1 w-1.5 -translate-x-1/2 rounded-full bg-ink ring-2 ring-white"
          style={{ left: toPercent(nowMinutes) }}
        />
      </div>

      <div className="relative mt-2 h-4 text-xs tabular-nums text-muted">
        {TICKS.map((tick, index) => (
          <span
            key={tick.minutes}
            className="absolute whitespace-nowrap"
            style={{ left: toPercent(tick.minutes), transform: shiftFor(index) }}
          >
            {tick.label}
          </span>
        ))}
      </div>
    </div>
  )
}
