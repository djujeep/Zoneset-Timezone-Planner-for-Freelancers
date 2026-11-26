const ITEMS = [
  { label: 'Night', swatch: 'h-3 w-6 rounded-full bg-night' },
  { label: 'Awake', swatch: 'h-3 w-6 rounded-full border border-rule bg-day' },
  { label: 'Your working hours', swatch: 'h-3 w-6 rounded-full bg-work/60' },
  { label: 'Now', swatch: 'h-4 w-1.5 rounded-full bg-ink' },
  { label: 'Shared hours', swatch: 'h-3 w-6 rounded-full bg-brass' },
]

export default function Legend() {
  return (
    <div className="mt-6 max-w-4xl">
      <p className="text-sm text-muted">
        Each bar shows one day in that city, from midnight on the left to midnight on the right.
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
        {ITEMS.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span className={item.swatch} aria-hidden="true" />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
