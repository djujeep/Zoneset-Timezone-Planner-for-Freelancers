// Remembers answers, so we ask the service once per country and year.
const cache = new Map()

export async function getHolidays(countryCode, year) {
  const key = `${countryCode}-${year}`
  if (cache.has(key)) return cache.get(key)

  const response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  )
  if (!response.ok) throw new Error('Could not load holidays')
  const data = await response.json()

  // Keep only nationwide holidays, and only one per date.
  const seen = new Set()
  const holidays = data
    .filter((holiday) => holiday.global)
    .filter((holiday) => {
      if (seen.has(holiday.date)) return false
      seen.add(holiday.date)
      return true
    })
    .map((holiday) => ({ date: holiday.date, name: holiday.name }))

  cache.set(key, holidays)
  return holidays
}