import { useEffect, useState } from 'react'
import { getHolidays } from '../utils/holidayApi.js'

// Shows a short warning when a deadline date is a nationwide public holiday.
export default function HolidayNote({ countryCode, date, place }) {
  const [holiday, setHoliday] = useState(null)

  useEffect(() => {
    if (!countryCode) return

    // If the row disappears before the answer arrives, we ignore the answer.
    let cancelled = false

    getHolidays(countryCode, date.slice(0, 4))
      .then((holidays) => {
        if (!cancelled) setHoliday(holidays.find((item) => item.date === date) ?? null)
      })
      .catch(() => {
        if (!cancelled) setHoliday(null)
      })

    return () => {
      cancelled = true
    }
  }, [countryCode, date])

  if (!holiday) return null

  return (
    <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
      {holiday.name} is a public holiday in the country of {place}. Your client may be away.
    </p>
  )
}