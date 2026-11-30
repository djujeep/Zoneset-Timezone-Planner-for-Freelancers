import DayStrip from './DayStrip.jsx'
import { roleFor } from '../data/roles.js'
import { workDays } from '../data/defaultSettings.js'
import { formatMinutes, minutesSinceMidnight, timeToMinutes, workSegments } from '../utils/time.js'

// A decorative strip at the top of the card, one look per kind of work.
const BANNERS = {
  designer: 'linear-gradient(90deg, #f97316, #f43f5e, #8b5cf6, #06b6d4, #22c55e)',
  writer: 'repeating-linear-gradient(0deg, rgb(154 52 18 / 0.28) 0 1px, transparent 1px 9px)',
  assistant: 'radial-gradient(circle, rgb(37 99 235 / 0.35) 2px, transparent 2.5px) 0 0 / 14px 14px',
  marketer: 'linear-gradient(135deg, rgb(190 24 93 / 0.4), rgb(249 115 22 / 0.4))',
  creator: 'repeating-linear-gradient(90deg, rgb(124 58 237 / 0.4) 0 10px, transparent 10px 18px)',
  other: 'linear-gradient(90deg, rgb(71 85 105 / 0.25), rgb(71 85 105 / 0.08))',
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function ProfileCard({ name, role, detail, timeZone, now, shown, workStart, workEnd, onEditRole }) {
  const theme = roleFor(role)
  const start = timeToMinutes(workStart)
  const end = timeToMinutes(workEnd)
  const minutes = minutesSinceMidnight(now, timeZone)
  const weekday = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(now)
  const isWorkDay = workDays.includes(DAYS.indexOf(weekday))
  const inHours = end > start ? minutes >= start && minutes < end : minutes >= start || minutes < end
  const available = isWorkDay && inHours

  const statusText = available
    ? `Available now, until ${formatMinutes(end)}`
    : isWorkDay && minutes < start
      ? `Off hours, back at ${formatMinutes(start)}`
      : 'Off hours'

  const initial = Array.from((name || '').trim())[0]?.toUpperCase() ?? '?'
  const segments = workSegments(shown, timeZone, timeZone, workStart, workEnd)
  const hours = `${formatMinutes(start)} - ${formatMinutes(end)}`

  return (
    <li className="glass rise rounded-3xl p-5 sm:p-6">
      {role && theme.id !== 'developer' && (
        <div className="mb-4 h-8 rounded-xl" style={{ background: BANNERS[theme.id] }} aria-hidden="true" />
      )}

      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white shadow-md"
            style={{ background: theme.color }}
          >
            {initial}
          </div>
          <span className="absolute bottom-0 right-0 flex h-4 w-4" aria-hidden="true">
            {available && (
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-60 motion-safe:animate-ping" />
            )}
            <span
              className={`relative inline-flex h-4 w-4 rounded-full ring-2 ring-white ${
                available ? 'bg-[#22c55e]' : 'bg-slate-400'
              }`}
            />
          </span>
        </div>

        <div className="min-w-0">
          <h2 className={`text-lg font-semibold ${theme.id === 'writer' ? 'font-serif' : ''}`}>{name}</h2>
          {role ? (
            <span
              className="mt-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold text-white"
              style={{ background: theme.color }}
            >
              <theme.Icon size={16} aria-hidden="true" />
              {role}
            </span>
          ) : (
            <button
              type="button"
              onClick={onEditRole}
              className="mt-1 rounded-full bg-white/80 px-3 py-1 text-sm font-semibold ring-1 ring-black/10 transition hover:bg-white"
            >
              + Add your role
            </button>
          )}
          <p className="mt-1 truncate text-sm text-muted">{detail}</p>
        </div>
      </div>

      <p className="mt-3 flex items-center gap-2 text-sm font-medium">
        <span className={`h-2.5 w-2.5 rounded-full ${available ? 'bg-[#22c55e]' : 'bg-slate-400'}`} aria-hidden="true" />
        {statusText}
      </p>

      {role && theme.id === 'developer' && (
        <div className="mt-4 overflow-hidden rounded-xl bg-[#12162b] font-mono text-[13px] leading-relaxed text-[#cdd6f4]">
          <div className="flex items-center gap-1.5 bg-black/30 px-3 py-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-[#8b93b8]">me.js</span>
          </div>
          <pre className="overflow-x-auto px-4 py-3">
            <span className="text-[#7dd3c0]">const</span> me = {'{'}
            {'\n  '}role: <span className="text-[#fdba74]">"{role}"</span>,
            {'\n  '}status: <span className="text-[#fdba74]">"{available ? 'available' : 'off hours'}"</span>,
            {'\n  '}hours: <span className="text-[#fdba74]">"{hours}"</span>,
            {'\n'}
            {'}'}
          </pre>
        </div>
      )}

      <div className="mt-4">
        <DayStrip nowMinutes={minutesSinceMidnight(shown, timeZone)} segments={segments} overlap={[]} />
        <p className="mt-2 text-sm text-muted">Your working hours: {hours}</p>
      </div>
    </li>
  )
}
