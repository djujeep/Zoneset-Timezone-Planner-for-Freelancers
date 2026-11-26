import { useId } from 'react'
import { awakeHours } from '../data/defaultSettings.js'
import { minutesSinceMidnight } from '../utils/time.js'

// A glossy analog clock for any time zone. The face turns dark at night.
// Pass `minutes` (minutes since midnight) to show a fixed time, or `now` + `timeZone` for a live one.
export default function AnalogClock({ now, timeZone, minutes: fixedMinutes, size = 96 }) {
  const uid = useId().replace(/:/g, '')
  const minutes = fixedMinutes ?? minutesSinceMidnight(now, timeZone)
  const night = minutes < awakeHours.start || minutes >= awakeHours.end

  const face = night ? '#1f2547' : '#ffffff'
  const mark = night ? '#eef0fa' : '#1b1b2f'
  const hourAngle = ((minutes % 720) / 720) * 360
  const minuteAngle = (minutes % 60) * 6

  const hand = (angle, length, width) => (
    <line
      x1="50"
      y1="50"
      x2="50"
      y2={50 - length}
      stroke={mark}
      strokeWidth={width}
      strokeLinecap="round"
      className="motion-reduce:transition-none"
      style={{
        transform: `rotate(${angle}deg)`,
        transformOrigin: '50px 50px',
        transition: 'transform 600ms ease-out',
      }}
    />
  )

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 8px 12px rgb(15 23 42 / 0.2))' }}
    >
      <defs>
        <clipPath id={`face-${uid}`}>
          <circle cx="50" cy="50" r="47" />
        </clipPath>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="50" cy="50" r="48" fill={face} stroke="rgb(27 27 47 / 0.18)" strokeWidth="1.5" />

      {Array.from({ length: 12 }, (_, i) => {
        const major = i % 3 === 0
        return (
          <line
            key={i}
            x1="50"
            y1={major ? 7 : 8}
            x2="50"
            y2={major ? 15 : 12}
            stroke={mark}
            strokeWidth={major ? 3 : 1.6}
            strokeLinecap="round"
            opacity={major ? 1 : 0.6}
            transform={`rotate(${i * 30} 50 50)`}
          />
        )
      })}

      {hand(hourAngle, 24, 5)}
      {hand(minuteAngle, 35, 3.2)}
      <circle cx="50" cy="50" r="4" fill="#c2410c" />
      <circle cx="50" cy="50" r="1.5" fill="#fff" />

      {/* glass lens highlight */}
      <g clipPath={`url(#face-${uid})`}>
        <ellipse
          cx="38"
          cy="24"
          rx="34"
          ry="17"
          fill={`url(#sheen-${uid})`}
          transform="rotate(-18 38 24)"
        />
      </g>
    </svg>
  )
}
