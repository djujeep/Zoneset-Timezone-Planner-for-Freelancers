import { formatDateTime, formatDay, nextClockChange, offsetMinutes, zonedTimeToDate } from './time.js'

const DAY = 24 * 60 * 60 * 1000

function gapText(minutes) {
  if (minutes === 0) return 'the same time as you'
  const total = Math.abs(minutes)
  const hours = Math.floor(total / 60)
  const rest = total % 60
  const size = `${hours} ${hours === 1 ? 'hour' : 'hours'}${rest ? ` ${rest} minutes` : ''}`
  return `${size} ${minutes > 0 ? 'ahead of' : 'behind'} you`
}

const dateKey = (date, timeZone) => new Intl.DateTimeFormat('en-CA', { timeZone }).format(date)

// A city (or you) is about to change its clocks, so the gap between you changes.
export function clockChangeNotices(cities, homeZone, now) {
  const out = []
  const homeChange = nextClockChange(homeZone, now, 21)
  for (const city of cities) {
    const cityChange = nextClockChange(city.timeZone, now, 21)
    const changes = []
    if (cityChange) changes.push({ at: cityChange.at, isHome: false })
    if (homeChange) changes.push({ at: homeChange.at, isHome: true })
    if (changes.length === 0) continue
    const next = changes.sort((a, b) => a.at - b.at)[0]
    const gapNow = offsetMinutes(now, city.timeZone) - offsetMinutes(now, homeZone)
    const gapAfter = offsetMinutes(next.at, city.timeZone) - offsetMinutes(next.at, homeZone)
    if (gapNow === gapAfter) continue
    const who = next.isHome ? 'Your clocks change' : `${city.name} changes its clocks`
    out.push({
      id: `clock-${city.id}-${next.at.getTime()}`,
      kind: 'clock',
      title: `${city.name}: the time gap is changing`,
      text: `${who} on ${formatDay(next.at, homeZone)}. After that, ${city.name} will be ${gapText(gapAfter)} instead of ${gapText(gapNow)}.`,
      when: next.at.getTime(),
    })
  }
  return out
}

// A public holiday in a client's country within the next 14 days.
export function holidayNotices(cities, holidays, now, homeZone) {
  const out = []
  const seen = new Set()
  const today = dateKey(now, homeZone)
  const limit = dateKey(new Date(now.getTime() + 14 * DAY), homeZone)
  for (const city of cities) {
    if (!city.countryCode) continue
    for (const year of new Set([today.slice(0, 4), limit.slice(0, 4)])) {
      for (const holiday of holidays[`${city.countryCode}-${year}`] ?? []) {
        const key = `${city.countryCode}-${holiday.date}`
        if (holiday.date < today || holiday.date > limit || seen.has(key)) continue
        seen.add(key)
        const place = city.country || city.name
        const noon = zonedTimeToDate(holiday.date, '12:00', city.timeZone)
        out.push({
          id: `holiday-${key}`,
          kind: 'holiday',
          title: `${holiday.name} in ${place}`,
          text: `${formatDay(noon, city.timeZone)} is a public holiday in ${place}. Your client in ${city.name} may be away.`,
          when: noon.getTime(),
        })
      }
    }
  }
  return out
}

// A deadline is inside the reminder window the person chose when they added it.
export function deadlineNotices(deadlines, homeZone, now) {
  const out = []
  for (const item of deadlines) {
    const lead = (item.remind ?? 180) * 60000
    if (lead === 0) continue
    const due = zonedTimeToDate(item.date, item.time, item.timeZone)
    const left = due.getTime() - now.getTime()
    if (left <= 0 || left > lead) continue
    out.push({
      id: `deadline-${item.id}`,
      kind: 'deadline',
      title: `Due soon: ${item.title}`,
      text: `Due ${formatDateTime(due, homeZone)} your time (${formatDateTime(due, item.timeZone)} in ${item.place}).`,
      when: due.getTime(),
    })
  }
  return out
}
