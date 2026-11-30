import { useRef, useState } from 'react'
import { XIcon } from '@phosphor-icons/react'
import useLocalStorage from '../hooks/useLocalStorage.js'

export default function AvailabilityMessage({ name, text }) {
  const dialogRef = useRef(null)
  const [copyState, setCopyState] = useState('idle')
  const [style, setStyle] = useLocalStorage('messageStyle', { greeting: 'Hi,', closing: '' })

  const fullText = [style.greeting.trim(), text, style.closing.trim()]
    .filter(Boolean)
    .join('\n\n')

  const open = () => {
    setCopyState('idle')
    dialogRef.current.showModal()
  }

  const close = () => dialogRef.current.close()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullText)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  const field = 'mt-2 block w-full rounded-xl bg-white/80 px-4 py-2.5 text-base ring-1 ring-black/10 focus:outline-none focus:ring-2 focus:ring-accent'

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-medium text-ink ring-1 ring-black/5 transition hover:bg-white"
      >
        Draft an availability message
      </button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-3xl bg-white p-6 text-ink backdrop:bg-black/40"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm text-muted">A message you can send to {name}.</p>
          <button type="button" onClick={close} aria-label="Close" className="text-muted hover:text-ink">
            <XIcon size={20} aria-hidden="true" />
          </button>
        </div>

        <label className="mt-4 block text-sm">
          Start with
          <input
            type="text"
            value={style.greeting}
            onChange={(event) => setStyle({ ...style, greeting: event.target.value })}
            placeholder="Hi,"
            className={field}
          />
        </label>

        <label className="mt-3 block text-sm">
          End with
          <input
            type="text"
            value={style.closing}
            onChange={(event) => setStyle({ ...style, closing: event.target.value })}
            placeholder="Thanks, your name"
            className={field}
          />
        </label>

        <p className="mt-5 select-all whitespace-pre-line text-base">{fullText}</p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button type="button" onClick={copy} className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white">
            Copy message
          </button>
          <span aria-live="polite" className="text-sm">
            {copyState === 'copied' && 'Copied'}
            {copyState === 'failed' && 'Copying is not available here. Select the text above and copy it.'}
          </span>
        </div>
      </dialog>
    </>
  )
}