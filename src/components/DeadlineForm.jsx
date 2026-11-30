import { useState } from 'react'

const field =
  'mt-2 block w-full min-w-0 appearance-none rounded-xl bg-white/80 px-4 py-2.5 text-base ring-1 ring-black/10 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent'

export default function DeadlineForm({ places, onAdd }) {
  const [title, setTitle] = useState('')
  const [placeId, setPlaceId] = useState(places[0]?.id ?? '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('17:00')
  const [remind, setRemind] = useState('180')

  const canAdd = Boolean(title.trim() && date && time && places.length > 0)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canAdd) return
    const place = places.find((item) => item.id === placeId) ?? places[0]
    onAdd({
      id: String(Date.now()),
      title: title.trim(),
      place: place.label,
      timeZone: place.timeZone,
      countryCode: place.countryCode,
      date,
      time,
      remind: Number(remind),
    })
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 grid max-w-xl gap-4 sm:grid-cols-2">
      <label className="block min-w-0 text-sm font-medium sm:col-span-2">
        What is due?
        <input
          type="text"
          autoFocus
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="For example: Logo draft for a client"
          className={field}
        />
      </label>

      <label className="block min-w-0 text-sm font-medium sm:col-span-2">
        Whose time is the deadline in?
        <select value={placeId} onChange={(event) => setPlaceId(event.target.value)} className={field}>
          {places.map((place) => (
            <option key={place.id} value={place.id}>
              {place.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block min-w-0 text-sm font-medium">
        Date
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={field} />
      </label>

      <label className="block min-w-0 text-sm font-medium">
        Time
        <input type="time" value={time} onChange={(event) => setTime(event.target.value)} className={field} />
      </label>

      <label className="block min-w-0 text-sm font-medium sm:col-span-2">
        Remind me
        <select value={remind} onChange={(event) => setRemind(event.target.value)} className={field}>
          <option value="0">No reminder</option>
          <option value="60">1 hour before</option>
          <option value="180">3 hours before</option>
          <option value="1440">1 day before</option>
        </select>
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={!canAdd}
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-900/20 transition hover:brightness-110 disabled:opacity-50 disabled:shadow-none"
        >
          Add deadline
        </button>
      </div>
    </form>
  )
}
