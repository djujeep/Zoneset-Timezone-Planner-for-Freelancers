import { useEffect } from 'react'
import { CaretDownIcon, XIcon } from '@phosphor-icons/react'

// The panel behind the hamburger button. Slides in from the right.
export default function MenuDrawer({ open, onClose, title = 'Menu', children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40">
      <div
        className="sheet-backdrop absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="drawer-panel glass absolute inset-y-0 right-0 w-[min(26rem,100%)] overflow-y-auto rounded-l-3xl p-5 text-ink sm:p-6"
        style={{ background: 'rgb(255 255 255 / 0.94)' }}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full bg-white p-2 ring-1 ring-black/10 transition hover:bg-day"
          >
            <XIcon size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4 space-y-2">{children}</div>
      </aside>
    </div>
  )
}

// One collapsible block inside the menu.
export function MenuSection({ title, icon: Icon, open, onToggle, children }) {
  return (
    <div className="rounded-2xl bg-white/70 ring-1 ring-black/5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-semibold"
      >
        <span className="flex items-center gap-3">
          <Icon size={22} aria-hidden="true" className="text-accent" />
          {title}
        </span>
        <CaretDownIcon
          size={18}
          aria-hidden="true"
          className={`transition ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  )
}
