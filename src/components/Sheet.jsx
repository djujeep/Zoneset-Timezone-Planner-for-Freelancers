import { useEffect } from 'react'
import { XIcon } from '@phosphor-icons/react'

// A panel that slides up from the bottom on phones and in from the right on larger screens.
export default function Sheet({ open, title, onClose, children }) {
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
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="sheet-panel glass absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl p-5 text-ink sm:p-6 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(42rem,100%)] md:rounded-l-3xl md:rounded-tr-none"
        style={{ background: 'rgb(255 255 255 / 0.93)' }}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full bg-white p-2 ring-1 ring-black/10 transition hover:bg-day"
          >
            <XIcon size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </section>
    </div>
  )
}
