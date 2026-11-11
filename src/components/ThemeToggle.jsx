const OPTIONS = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
]

export default function ThemeToggle({ choice, onChange }) {
    return (
        <div role="radiogroup" aria-label="Colour mode" className="inline-flex  border border-rule">
            {OPTIONS.map((option) => {
                const selected = choice === option.value
                return (
                    <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onChange(option.value)}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
              selected ? 'bg-ink text-surface' : 'text-muted hover:text-ink'
            }`}
            >
                {option.label}
            </button>
                )
            })}
        </div>
    )
}