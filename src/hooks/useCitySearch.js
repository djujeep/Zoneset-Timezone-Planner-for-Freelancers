import { useEffect, useState } from 'react'
import { searchCities } from '../utils/cityApi.js'

const cache = new Map()

export default function useCitySearch(query) {
  const text = query.trim()
  const [state, setState] = useState({ text: '', status: 'idle', results: [] })

  useEffect(() => {
    if (text.length < 2) return

    const key = text.toLowerCase()
    const controller = new AbortController()
    const delay = cache.has(key) ? 0 : 400

    const timer = setTimeout(() => {
      if (cache.has(key)) {
        setState({ text, status: 'done', results: cache.get(key) })
        return
      }
      searchCities(text, controller.signal)
        .then((results) => {
          cache.set(key, results)
          setState({ text, status: 'done', results })
        })
        .catch((error) => {
          if (error.name !== 'AbortError') {
            setState({ text, status: 'error', results: [] })
          }
        })
    }, delay)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [text])

  if (text.length < 2) return { status: 'idle', results: [] }
  if (state.text !== text) return { status: 'loading', results: [] }
  return { status: state.status, results: state.results }
}