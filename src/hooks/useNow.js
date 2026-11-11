import { useEffect, useState } from 'react'

export default function useNow() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer

    const scheduleNext = () => {
      const msToNextMinute = 60000 - (Date.now() % 60000)
      timer = setTimeout(() => {
        setNow(new Date())
        scheduleNext()
      }, msToNextMinute)
    }
    scheduleNext()

    const refresh = () => setNow(new Date())
    document.addEventListener('visibilitychange', refresh)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return now
}