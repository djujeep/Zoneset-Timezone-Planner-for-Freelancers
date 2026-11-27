import { useEffect } from 'react'
import { CheckCircleIcon } from '@phosphor-icons/react'
import Logo from './Logo.jsx'

const APP_NAME = 'Zoneset'

const points = [
  "See every client's time at once",
  'Know your working time before a deadline',
  'Get warned about holidays and clock changes',
]

export default function WelcomeScreen({ heading, line, button, onContinue, autoContinueMs }) {
  // Returning users auto-continue after a moment, so we keep their screen short.
  const returning = Boolean(autoContinueMs)

  useEffect(() => {
    if (!autoContinueMs) return
    const timer = setTimeout(onContinue, autoContinueMs)
    return () => clearTimeout(timer)
  }, [autoContinueMs, onContinue])

  return (
    <main className="calm-bg flex min-h-screen items-center justify-center p-6 text-ink">
      <div className="glass rise w-full max-w-lg rounded-3xl p-8 sm:p-10">
        <div className="flex items-center gap-3 text-xl font-bold tracking-tight">
          <Logo size={36} className="rounded-lg shadow-md ring-1 ring-black/10" />
          {APP_NAME}
        </div>

        <p className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Never miss a client deadline because of time zones.
        </p>
        <p className="mt-3 text-muted">
          A time zone planner for freelancers. {APP_NAME} shows each client's local time, your
          working hours before a deadline, and holidays abroad.
        </p>

        {!returning && (
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-medium">
                <CheckCircleIcon size={22} weight="fill" aria-hidden="true" className="shrink-0 text-accent" />
                {point}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 border-t border-rule pt-6">
          <h1 className="text-xl font-semibold">{heading}</h1>
          <p className="mt-2 text-muted">{line}</p>
          <button
            type="button"
            onClick={onContinue}
            className="mt-6 rounded-full bg-accent px-7 py-3 text-base font-semibold text-white shadow-lg shadow-orange-900/20 transition hover:brightness-110"
          >
            {button}
          </button>
        </div>
      </div>
    </main>
  )
}