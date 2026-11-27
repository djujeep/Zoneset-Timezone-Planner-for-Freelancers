import { useEffect, useState } from 'react'
import { getWeather } from '../utils/weatherApi.js'

export default function useWeather(latitude, longitude) {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    if (latitude == null || longitude == null) return

    let cancelled = false
    const load = () => {
      getWeather(latitude, longitude)
        .then((result) => {
          if (!cancelled) setWeather(result)
        })
        .catch(() => {
          if (!cancelled) setWeather(null)
        })
    }

    load()
    const timer = setInterval(load, 10 * 60 * 1000)

    return () => {
      cancelled = true
      clearInterval(timer)
    }
  }, [latitude, longitude])

  return weather
}