import { useState } from 'react'
import { OTHER, ROLES } from '../data/roles.js'

const chip = (active) =>
  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
    active ? 'bg-accent text-white ring-accent' : 'bg-white/80 text-ink ring-black/10 hover:bg-white'
  }`

export default function RolePicker({ value, onChange }) {
  const preset = ROLES.some((role) => role.label === value)
  const [other, setOther] = useState(Boolean(value) && !preset)

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {ROLES.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === label}
            onClick={() => {
              setOther(false)
              onChange(label)
            }}
            className={chip(value === label)}
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={other}
          onClick={() => {
            setOther(true)
            if (preset) onChange('')
          }}
          className={chip(other)}
        >
          <OTHER.Icon size={18} aria-hidden="true" />
          Other
        </button>
      </div>

      {other && (
        <input
          type="text"
          value={preset ? '' : value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="For example: Data analyst"
          className="mt-3 w-full rounded-xl bg-white/80 px-4 py-2.5 text-base ring-1 ring-black/10 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
      )}
    </div>
  )
}
