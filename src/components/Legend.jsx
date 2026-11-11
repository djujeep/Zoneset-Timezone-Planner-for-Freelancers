const ITEMS = [
  { label: 'Night', swatch: 'h-3 w-5 border border-rule bg-night' },
  { label: 'Awake', swatch: 'h-3 w-5 border border-rule bg-day' },
  { label: 'Your working hours', swatch: 'h-3 w-5 bg-brass/40' },
  { label: 'Now', swatch: 'h-4 w-0.5 bg-brass' },
]

export default function Legend() {
  return (
    <div className="mt-6 max-w-4xl">
      <p className="text-sm text-muted">
        Each bar shows one day in that city, from midnight on the left to midnight on the right.
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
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