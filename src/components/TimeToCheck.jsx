export default function TimeToCheck({ value, onChange }) {
  return (
    <div className="mt-6 max-w-md">
      <label htmlFor="check-time" className="text-sm font-medium">
        Time to check, in your time zone
      </label>
      <div className="mt-2 flex items-center gap-4">
        <input
          id="check-time"
          type="time"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="border-b border-rule bg-transparent py-1 text-lg"
        />
        <button
          type="button"
          onClick={() => onChange('')}
          disabled={!value}
          className="text-sm text-muted underline underline-offset-4 hover:text-ink disabled:no-underline disabled:opacity-40"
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