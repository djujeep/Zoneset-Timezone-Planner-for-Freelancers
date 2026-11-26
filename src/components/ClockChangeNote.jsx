import { formatDay, nextClockChange, offsetMinutes } from '../utils/time.js'

function gapText(minutes) {
  if (minutes === 0) return 'the same time as you'
  const total = Math.abs(minutes)
  const hours = Math.floor(total / 60)
  const rest = total % 60
  const hourWord = hours === 1 ? 'hour' : 'hours'
  const size = rest === 0 ? `${hours} ${hourWord}` : `${hours} ${hourWord} ${rest} minutes`
  return `${size} ${minutes > 0 ? 'ahead of' : 'behind'} you`
}

// Warns when the gap between you and a city is about to change.
export default function ClockChangeNote({ name, timeZone, homeZone, now }) {
  const cityChange = nextClockChange(timeZone, now)
  const homeChange = nextClockChange(homeZone, now)

  const changes = []
  if (cityChange) changes.push({ at: cityChange.at, isHome: false })
  if (homeChange) changes.push({ at: homeChange.at, isHome: true })
  if (changes.length === 0) return null

  const next = changes.sort((a, b) => a.at - b.at)[0]

  const gapNow = offsetMinutes(now, timeZone) - offsetMinutes(now, homeZone)
  const gapAfter = offsetMinutes(next.at, timeZone) - offsetMinutes(next.at, homeZone)
  if (gapNow === gapAfter) return null

  const who = next.isHome ? 'Your clocks change' : `${name} changes its clocks`

  return (
    <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
      {who} on {formatDay(next.at, homeZone)}. After that, {name} will be {gapText(gapAfter)}{' '}
      instead of {gapText(gapNow)}.
    </p>
  )
}