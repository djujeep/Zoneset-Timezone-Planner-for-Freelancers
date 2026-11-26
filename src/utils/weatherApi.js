
const cache = new Map()
const TEN_MINUTES = 10 * 60 * 1000

export async function getWeather(latitude, longitude) {
  const key = `${Number(latitude).toFixed(2)},${Number(longitude).toFixed(2)}`
  const saved = cache.get(key)
  if (saved && Date.now() - saved.time < TEN_MINUTES) return saved.weather

  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,weather_code,is_day',
  })
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`)
  if (!response.ok) throw new Error('Could not load weather')
  const data = await response.json()

  const weather = {
    temperature: Math.round(data.current.temperature_2m),
    code: data.current.weather_code,
    isDay: data.current.is_day === 1,
  }
  cache.set(key, { time: Date.now(), weather })
  return weather
}