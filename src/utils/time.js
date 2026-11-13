import { awakeHours } from '../data/defaultSettings.js'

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