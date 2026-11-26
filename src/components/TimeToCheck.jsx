export default function TimeToCheck({ value, onChange }) {
  return (
    <div className="mt-6 max-w-md">
      <label htmlFor="check-time" className="text-sm font-medium">
        Time to check, in your time zone
      </label>
      <div className="mt-2 flex items-center gap-3">
        <input
          id="check-time"
          type="time"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 appearance-none rounded-xl bg-white/80 px-4 py-2.5 text-lg ring-1 ring-black/10 focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          type="button"
          onClick={() => onChange('')}
          disabled={!value}
          className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium ring-1 ring-black/5 transition hover:bg-white disabled:opacity-40"
        >
          Back to now
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">
        {value ? 'Showing every city at this time.' : 'Showing every city right now.'}
      </p>
    </div>
  )
}
