import { useState } from 'react'
import { BellRingingIcon, CalendarCheckIcon, ClockClockwiseIcon, FlagIcon } from '@phosphor-icons/react'

const ICONS = { deadline: CalendarCheckIcon, holiday: FlagIcon, clock: ClockClockwiseIcon }

export default function NoticeList({ items }) {
  const supported = typeof Notification !== 'undefined'
  const [permission, setPermission] = useState(supported ? Notification.permission : 'denied')

  return (
    <div>
      {supported && permission === 'default' && (
        <button
          type="button"
          onClick={() => Notification.requestPermission().then(setPermission)}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-900/20 transition hover:brightness-110"
        >
          <BellRingingIcon size={18} aria-hidden="true" />
          Turn on alerts
        </button>
      )}
      {supported && permission === 'denied' && (
        <p className="mb-4 text-sm text-muted">
          Alerts are blocked for this site. You can allow them in your browser's site settings.
        </p>
      )}

      {items.length === 0 ? (
        <p className="rounded-2xl bg-white/70 p-4 text-muted ring-1 ring-black/5">
          All quiet. We'll tell you here about clock changes, client holidays, and deadlines that
          are coming up.
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const Icon = ICONS[item.kind]
            return (
              <li key={item.id} className="flex gap-3 rounded-2xl bg-white/70 p-3 ring-1 ring-black/5">
                <Icon size={24} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <p className="mt-5 text-xs text-muted">
        Alerts appear while Zoneset is open in a browser tab. For a reminder when it's closed, use
        "Add to Google Calendar" on a deadline.
      </p>
    </div>
  )
}
