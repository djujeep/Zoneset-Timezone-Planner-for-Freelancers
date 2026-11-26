const ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'

export async function searchCities(query, signal) {
  const url = `${ENDPOINT}?name=${encodeURIComponent(query)}&count=6&language=en&format=json`

  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('City search failed')

  const data = await response.json()

  return (data.results ?? [])
    .filter((place) => place.timezone)
    .map((place) => ({
      id: place.id,
      name: place.name,
      region: place.admin1 ?? '',
      country: place.country ?? '',
      countryCode: place.country_code,
      latitude: place.latitude,
      longitude: place.longitude,
      timeZone: place.timezone,
    }))
}