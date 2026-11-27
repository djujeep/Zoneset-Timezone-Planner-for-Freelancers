import { awakeHours, workDays as defaultWorkDays } from '../data/defaultSettings.js'

export function detectZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

export function formatTime(date, timeZone) {
    return new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: 'numeric',
        minute: '2-digit',
    }).format(date)
}

export function formatDay(date, timeZone) {
    return new Intl.DateTimeFormat('en-US', {
        timeZone,
        weekday: 'short',
        day: 'numeric',
        month: 'short',
    }) .format(date)
}

export function offsetLabel(date, timeZone) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'shortOffset',
    }).formatToParts(date)
    return parts.find((part) => part.type === 'timeZoneName')?.value ?? ''
}

export function minutesSinceMidnight(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const hour = Number(parts.find((part) => part.type === 'hour').value)
  const minute = Number(parts.find((part) => part.type === 'minute').value)
  return hour * 60 + minute
}

export function timeToMinutes(text) {
  const [hour, minute] = text.split(':').map(Number)
  return hour * 60 + minute
}

export function describePeriod(minutes) {
  if (minutes < awakeHours.start || minutes >= awakeHours.end) return 'Night'
  if (minutes < 720) return 'Morning'
  if (minutes < 1020) return 'Afternoon'
  return 'Evening'
}

export function workSegments(date, homeZone, cityZone, workStart, workEnd) {

  const gap = minutesSinceMidnight(date, cityZone) - minutesSinceMidnight(date, homeZone)

  const startMinutes = timeToMinutes(workStart)
  let length = timeToMinutes(workEnd) - startMinutes
  if (length <= 0) length += 1440 

  const start = (((startMinutes + gap) % 1440) + 1440) % 1440
  const end = start + length

  if (end <= 1440) return [{ start, end }]
  return [
    { start, end: 1440 },
    { start: 0, end: end - 1440 },
  ]
}

export function momentFromHomeTime(now, homeZone, timeText) {
  const wholeMinute = now.getTime() - (now.getTime() % 60000)
  const difference = timeToMinutes(timeText) - minutesSinceMidnight(now, homeZone)
  return new Date(wholeMinute + difference * 60000)
}
function intersect(listA, listB) {
  const result = []
  for (const a of listA) {
    for (const b of listB) {
      const start = Math.max(a.start, b.start)
      const end = Math.min(a.end, b.end)
      if (end > start) result.push({ start, end })
    }
  }
  return result
}

export function formatMinutes(minutes) {
  const wrapped = ((minutes % 1440) + 1440) % 1440
  const hour24 = Math.floor(wrapped / 60)
  const minute = wrapped % 60
  const suffix = hour24 < 12 ? 'am' : 'pm'
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
  return `${hour12}:${String(minute).padStart(2, '0')} ${suffix}`
}

export function sharedHours(date, homeZone, cityZone, workStart, workEnd) {
  const mine = workSegments(date, homeZone, cityZone, workStart, workEnd)
  const city = intersect(mine, [{ start: awakeHours.start, end: awakeHours.end }])
  const gap = minutesSinceMidnight(date, cityZone) - minutesSinceMidnight(date, homeZone)
  const home = city.map((part) => ({ start: part.start - gap, end: part.end - gap }))
  return { city, home }
}

function dateStamp(date, timeZone) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(date)
    .replaceAll('-', '')
}

function clockStamp(minutes) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0')
  const minute = String(minutes % 60).padStart(2, '0')
  return `${hour}${minute}00`
}

export function googleCalendarUrl({ title, details, timeZone, date, start, end }) {
  const day = dateStamp(date, timeZone)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    dates: `${day}T${clockStamp(start)}/${day}T${clockStamp(end)}`,
    ctz: timeZone,
    recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR',
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
function zoneOffsetMinutes(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(date)
  const get = (type) => Number(parts.find((part) => part.type === type).value)
  const asIfUtc = Date.UTC(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour'),
    get('minute'),
    get('second'),
  )
  return (asIfUtc - date.getTime()) / 60000
}

export function zonedTimeToDate(dateText, timeText, timeZone) {
  const [year, month, day] = dateText.split('-').map(Number)
  const [hour, minute] = timeText.split(':').map(Number)
  const guess = Date.UTC(year, month - 1, day, hour, minute)
  const first = guess - zoneOffsetMinutes(new Date(guess), timeZone) * 60000

  const second = guess - zoneOffsetMinutes(new Date(first), timeZone) * 60000
  return new Date(second)
}

export function formatDateTime(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}
export function formatCountdown(milliseconds) {
  const late = milliseconds < 0
  const totalMinutes = Math.floor(Math.abs(milliseconds) / 60000)
  const days = Math.floor(totalMinutes / 1440)
  const hours = Math.floor((totalMinutes % 1440) / 60)
  const minutes = totalMinutes % 60

  const parts = []
  if (days > 0) parts.push(`${days} ${days === 1 ? 'day' : 'days'}`)
  if (hours > 0 && days < 3) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`)
  if (days === 0 && hours === 0) parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`)

  const text = parts.join(' ')
  return late ? `${text} overdue` : `in ${text}`
}

function utcStamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

export function googleEventUrl({ title, details, start, end }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    dates: `${utcStamp(start)}/${utcStamp(end)}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function workingMinutesBetween(
  from,
  to,
  homeZone,
  workStart,
  workEnd,
  workDays = defaultWorkDays,
) {
  if (to <= from) return 0

  const stamp = dateStamp(from, homeZone)
  const year = Number(stamp.slice(0, 4))
  const month = Number(stamp.slice(4, 6))
  const day = Number(stamp.slice(6, 8))
  const crossesMidnight = timeToMinutes(workEnd) <= timeToMinutes(workStart)

  let total = 0

  for (let offset = -1; offset <= 120; offset += 1) {
    const startDay = new Date(Date.UTC(year, month - 1, day + offset))
    if (!workDays.includes(startDay.getUTCDay())) continue

    const endDay = new Date(Date.UTC(year, month - 1, day + offset + (crossesMidnight ? 1 : 0)))
    const start = zonedTimeToDate(startDay.toISOString().slice(0, 10), workStart, homeZone)
    const end = zonedTimeToDate(endDay.toISOString().slice(0, 10), workEnd, homeZone)

    const overlapStart = Math.max(start.getTime(), from.getTime())
    const overlapEnd = Math.min(end.getTime(), to.getTime())
    if (overlapEnd > overlapStart) total += (overlapEnd - overlapStart) / 60000

    if (start.getTime() > to.getTime()) break
  }
  return Math.round(total)
}

export function formatWorkTime(minutes) {
  if (minutes <= 0) return 'no working hours'
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} minutes`
  return rest === 0 ? `${hours} hours` : `${hours} hours ${rest} minutes`
}

export function offsetMinutes(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(date)

  const get = (type) => Number(parts.find((part) => part.type === type).value)
  const asIfUtc = Date.UTC(
    get('year'),
    get('month') - 1,
    get('day'),
    get('hour'),
    get('minute'),
    get('second'),
  )
  const real = Math.floor(date.getTime() / 1000) * 1000
  return Math.round((asIfUtc - real) / 60000)
}

export function nextClockChange(timeZone, from, days = 60) {
  const day = 24 * 60 * 60 * 1000
  const before = offsetMinutes(from, timeZone)

  for (let i = 1; i <= days; i += 1) {
    const end = from.getTime() + i * day
    if (offsetMinutes(new Date(end), timeZone) === before) continue

    let low = end - day
    let high = end
    while (high - low > 60000) {
      const middle = Math.floor((low + high) / 2)
      if (offsetMinutes(new Date(middle), timeZone) === before) low = middle
      else high = middle
    }
    return { at: new Date(high) }
  }
  return null
}