import { useState } from 'react'
import CitySearch from './CitySearch.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { defaultProfile } from '../data/defaultSettings.js'
import { detectZone, formatTime, offsetLabel } from '../utils/time.js'

const TOTAL_STEPS = 5

export default function SetupFlow({ onFinish, theme, onThemeChange }) {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState(() => ({
    name: '',
    homeZone: detectZone(),
    homeLabel: '',
    workStart: defaultProfile.workStart,
    workEnd: defaultProfile.workEnd,
    cities: [],
  }))

  const now = new Date()

  const update = (changes) => setAnswers((current) => ({ ...current, ...changes }))

  const addCity = (city) => {
    setAnswers((current) =>
      current.cities.some((item) => item.id === city.id)
        ? current
        : { ...current, cities: [...current.cities, city] },
    )
  }

  const removeCity = (id) => {
    setAnswers((current) => ({
      ...current,
      cities: current.cities.filter((item) => item.id !== id),
    }))
  }

  const canContinue =
    step === 1
      ? answers.name.trim().length > 0
      : step === 3
        ? Boolean(answers.workStart && answers.workEnd)
        : true

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canContinue) return
    if (step < TOTAL_STEPS) setStep(step + 1)
    else onFinish({ ...answers, name: answers.name.trim() })
  }

  const place = (city) => [city.region, city.country].filter(Boolean).join(', ')

  return (
    <main className="flex min-h-screen items-center bg-surface p-6 text-ink">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md">
        <p className="text-sm text-muted">
          Step {step} of {TOTAL_STEPS}
        </p>
        <div className="mt-2 h-px bg-rule">
          <div
            className="h-px bg-brass transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>

        {step === 1 && (
          <div>
            <label htmlFor="name" className="mt-6 block text-xl font-semibold">
              What should we call you?
            </label>
            <input
              id="name"
              type="text"
              value={answers.name}
              onChange={(event) => update({ name: event.target.value })}
              autoComplete="given-name"
              autoFocus
              className="mt-4 w-full border-b border-rule bg-transparent py-2 text-lg"
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mt-6 text-xl font-semibold">Where are you based?</h2>
            <p className="mt-3 text-muted">
              We think your time zone is {answers.homeLabel || answers.homeZone}, where it is{' '}
              {formatTime(now, answers.homeZone)} now ({offsetLabel(now, answers.homeZone)}). If
              that is wrong, search for your city.
            </p>
            <div className="mt-4">
              <CitySearch
                label="Your city"
                onSelect={(city) =>
                  update({
                    homeZone: city.timeZone,
                    homeLabel: [city.name, city.country].filter(Boolean).join(', '),
                  })
                }
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="mt-6 text-xl font-semibold">When do you work?</h2>
            <p className="mt-3 text-muted">
              Use times in your own time zone. We use them to show where your day overlaps with
              your clients.
            </p>
            <div className="mt-4 flex gap-6">
              <label className="block text-sm">
                Start
                <input
                  type="time"
                  value={answers.workStart}
                  onChange={(event) => update({ workStart: event.target.value })}
                  className="mt-1 block border-b border-rule bg-transparent py-1 text-lg"
                />
              </label>
              <label className="block text-sm">
                End
                <input
                  type="time"
                  value={answers.workEnd}
                  onChange={(event) => update({ workEnd: event.target.value })}
                  className="mt-1 block border-b border-rule bg-transparent py-1 text-lg"
                />
              </label>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="mt-6 text-xl font-semibold">Which cities do you work with?</h2>
            <p className="mt-3 text-muted">
              Optional. Add the places where your clients are. You can change this any time.
            </p>
            <div className="mt-4">
              <CitySearch onSelect={addCity} />
            </div>
            {answers.cities.length > 0 && (
              <ul className="mt-4 border-t border-rule">
                {answers.cities.map((city) => (
                  <li
                    key={city.id}
                    className="flex items-center justify-between gap-4 border-b border-rule py-2"
                  >
                    <span>
                      {city.name} <span className="text-sm text-muted">{place(city)}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCity(city.id)}
                      aria-label={`Remove ${city.name}`}
                      className="text-sm text-muted underline underline-offset-4 hover:text-ink"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="mt-6 text-xl font-semibold">How should it look?</h2>
            <p className="mt-3 text-muted">System follows your device. You can change it later.</p>
            <div className="mt-4">
              <ThemeToggle choice={theme} onChange={onThemeChange} />
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="text-sm text-muted underline underline-offset-4 hover:text-ink"
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={!canContinue}
            className="bg-ink px-5 py-2 text-sm font-medium text-surface disabled:opacity-40"
          >
            {step === TOTAL_STEPS ? 'Open my planner' : 'Continue'}
          </button>
        </div>
      </form>
    </main>
  )
}