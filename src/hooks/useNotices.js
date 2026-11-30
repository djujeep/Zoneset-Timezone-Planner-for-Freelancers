import { useEffect, useMemo, useState } from 'react'
import useLocalStorage from './useLocalStorage.js'
import { getHolidays } from '../utils/holidayApi.js'
import { clockChangeNotices, deadlineNotices, holidayNotices } from '../utils/notices.js'

// Builds the notification list from your cities and deadlines.
export default function useNotices(profile, cities, deadlines, now) {
  const [holidays, setHolidays] = useState({})
  const [readIds, setReadIds] = useLocalStorage('readNotices', [])
  const [alerted, setAlerted] = useLocalStorage('alertedNotices', [])
  const year = now.getFullYear()
  const codes = [...new Set(cities.map((city) => city.countryCode).filter(Boolean))].join(',')

  useEffect(() => {
    let cancelled = false
    codes
      .split(',')
      .filter(Boolean)
      .forEach((code) => {
        ;[year, year + 1].forEach((y) => {
          getHolidays(code, y)
            .then((list) => {
              if (!cancelled) setHolidays((prev) => ({ ...prev, [`${code}-${y}`]: list }))
            })
            .catch(() => {})
        })
      })
    return () => {
      cancelled = true
    }
  }, [codes, year])

  const items = useMemo(() => {
    // Before setup there is no home time zone yet, so there is nothing to work out.
    if (!profile.homeZone) return []
    return [
      ...deadlineNotices(deadlines, profile.homeZone, now),
      ...holidayNotices(cities, holidays, now, profile.homeZone),
      ...clockChangeNotices(cities, profile.homeZone, now),
    ].sort((a, b) => a.when - b.when)
  }, [deadlines, cities, holidays, profile.homeZone, now])

  // Browser alerts: only while the app is open, and only once per notice.
  useEffect(() => {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
    const fresh = items.filter((item) => !alerted.includes(item.id))
    if (fresh.length === 0) return
    fresh.forEach((item) => new Notification(item.title, { body: item.text }))
    setAlerted([...alerted, ...fresh.map((item) => item.id)])
  }, [items, alerted, setAlerted])

  return {
    items,
    unread: items.filter((item) => !readIds.includes(item.id)).length,
    markAllRead: () => setReadIds(items.map((item) => item.id)),
  }
}
