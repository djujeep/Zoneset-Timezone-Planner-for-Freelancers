import { useState } from 'react'
import { CalendarPlusIcon, TrashIcon } from '@phosphor-icons/react'
import HolidayNote from './HolidayNote.jsx'
import AnalogClock from './AnalogClock.jsx'
import {
  formatCountdown,
  formatDateTime,
  formatWorkTime,
  googleEventUrl,
  workingMinutesBetween,
  zonedTimeToDate,
} from '../utils/time.js'

const pill =
  'inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-medium text-ink ring-1 ring-black/5 transition hover:bg-white'

export default function DeadlineList({ deadlines, homeZone, now, workStart, workEnd, onRemove }) {
  const [openedId, setOpenedId] = useState('')

  if (deadlines.length === 0) {
    return (
      <p className="mt-5 rounded-2xl bg-white/50 p-4 text-muted ring-1 ring-black/5">
        No deadlines yet. Add one above and we'll count your working hours before it.
      </p>
    )
  }

  const items = deadlines
    .map((item) => ({ ...item, due: zonedTimeToDate(item.date, item.time, item.timeZone) }))
    .sort((a, b) => a.due - b.due)

  return (
    <ul className="mt-5 max-w-4xl space-y-3">
      {items.map((item) => {
        const remaining = item.due.getTime() - now.getTime()
        const workMinutes =
          remaining > 0 ? workingMinutesBetween(now, item.due, homeZone, workStart, workEnd) : 0
        const calendarUrl = googleEventUrl({
          title: `Deadline: ${item.title}`,
          details: `Due ${formatDateTime(item.due, item.timeZone)} (${item.place}).`,
          start: item.due,
          end: new Date(item.due.getTime() + 30 * 60000),
        })

        return (
          <li key={item.id} className="rounded-2xl bg-white/70 p-4 ring-1 ring-black/5">
            <div className="flex gap-4">
              <AnalogClock now={item.due} timeZone={item.timeZone} size={56} />

              <div className="min-w-0 flex-1">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1">
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold ${
                      remaining < 0 ? 'bg-red-100 text-red-800' : 'bg-day'
                    }`}
                  >
                    {formatCountdown(remaining)}
                  </span>
                </p>
                {remaining > 0 && (
                  <p className="mt-2 text-sm font-medium">
                    Your working time before it: {formatWorkTime(workMinutes)}
                  </p>
                )}
                <p className="mt-1 text-sm text-muted">
                  Due {formatDateTime(item.due, item.timeZone)} ({item.place})
                </p>
                <p className="text-sm text-muted">{formatDateTime(item.due, homeZone)}, your time</p>
                <HolidayNote countryCode={item.countryCode} date={item.date} place={item.place} />

                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenedId(item.id)}
                    className={pill}
                  >
                    <CalendarPlusIcon size={16} aria-hidden="true" />
                    Add to Google Calendar
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove deadline ${item.title}`}
                    className={`${pill} text-muted`}
                  >
                    <TrashIcon size={16} aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {openedId === item.id && (
              <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
                After you save it, set a phone alarm a few hours before this deadline. A calendar
                notification is easy to miss.
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}
