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

  const field = 'mt-1 block w-full border-b border-rule bg-transparent py-1 text-base'

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="text-sm text-muted underline underline-offset-4 hover:text-ink"
      >
        Message for {name}
      </button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(28rem,calc(100%-2rem))] border border-rule bg-surface p-6 text-ink backdrop:bg-black/40"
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
          <button type="button" onClick={copy} className="bg-ink px-4 py-2 text-sm font-medium text-surface">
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