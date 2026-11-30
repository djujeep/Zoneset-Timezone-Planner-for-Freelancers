import { detectZone, minutesSinceMidnight } from '../utils/time.js'

const SKIES = ['morning', 'day', 'dusk', 'night']

export function skyFor(minutes) {
  if (minutes >= 300 && minutes < 660) return 'morning' // 5:00 am to 10:59 am
  if (minutes >= 660 && minutes < 1020) return 'day' // 11:00 am to 4:59 pm
  if (minutes >= 1020 && minutes < 1200) return 'dusk' // 5:00 pm to 7:59 pm
  return 'night' // 8:00 pm to 4:59 am
}

// Before setup there is no home zone yet, so we fall back to the device's own zone.
// Add ?sky=night (or morning, day, dusk) to the address to preview a sky.
export default function useSky(now, timeZone) {
  const forced = new URLSearchParams(window.location.search).get('sky')
  if (SKIES.includes(forced)) return { sky: forced }
  return { sky: skyFor(minutesSinceMidnight(now, timeZone || detectZone())) }
}
