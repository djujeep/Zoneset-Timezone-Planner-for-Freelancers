import { useState } from 'react'
import CitySearch from './CitySearch.jsx'
import AnalogClock from './AnalogClock.jsx'
import { defaultProfile } from '../data/defaultSettings.js'
import {
  detectZone,
  formatMinutes,
  formatTime,
  formatWorkTime,
  offsetLabel,
  timeToMinutes,
} from '../utils/time.js'
import { ArrowRightIcon, MapPinIcon } from '@phosphor-icons/react'
import EmojiNameField from './EmojiNameField.jsx'
import RolePicker from './RolePicker.jsx'

const TOTAL_STEPS = 5

const primary =
  'rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-900/20 transition hover:brightness-110 disabled:opacity-40 disabled:shadow-none'
const ghost =
  'rounded-full bg-white/70 px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-black/5 transition hover:bg-white'
const changeBtn =
  'rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink ring-1 ring-black/10 transition hover:bg-white/80'
const timeField =
  'mt-2 block w-full min-w-0 appearance-none rounded-xl bg-white/80 px-4 py-2.5 text-lg ring-1 ring-black/10 focus:outline-none focus:ring-2 focus:ring-accent'

export default function SetupFlow({ onFinish }) {
  const [step, setStep] = useState(1)
  const [changingHome, setChangingHome] = useState(false)
  const [answers, setAnswers] = useState(() => ({
    name: '',
    role: '',
    homeZone: detectZone(),
    homeLabel: '',
    workStart: defaultProfile.workStart,
    workEnd: defaultProfile.workEnd,
    cities: [],
  }))

  const now = new Date()

  const startMinutes = answers.workStart ? timeToMinutes(answers.workStart) : undefined
  const endMinutes = answers.workEnd ? timeToMinutes(answers.workEnd) : undefined
  const hasHours = startMinutes !== undefined && endMinutes !== undefined
  let dayLength = 0
  if (hasHours) {
    dayLength = endMinutes - startMinutes
    if (dayLength <= 0) dayLength += 1440
  }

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
      : step === 2
        ? answers.role.trim().length > 0
        : step === 4
          ? Boolean(answers.workStart && answers.workEnd)
          : true

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canContinue) return
    if (step < TOTAL_STEPS) setStep(step + 1)
    else onFinish({ ...answers, name: answers.name.trim(), role: answers.role.trim() })
  }

  const place = (city) => [city.region, city.country].filter(Boolean).join(', ')

  return (
    <main className="calm-bg flex min-h-screen items-center justify-center p-6 text-ink">
      <form
        onSubmit={handleSubmit}
        className="glass rise w-full max-w-md rounded-3xl p-6 sm:p-8"
      >
        <p className="text-sm font-medium text-muted">
          Step {step} of {TOTAL_STEPS}
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10">
          <div
            className="h-2 rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>

        {step === 1 && (
          <div className="rise">
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Let's start with your name</h2>
            <p className="mt-3 text-muted">
              We'll use it to say hello. Add an emoji if you like, it's your space.
            </p>
            <div className="mt-4">
              <EmojiNameField
                label="Your name"
                value={answers.name}
                onChange={(name) => update({ name })}
                theme="light"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="rise">
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">What do you do?</h2>
            <p className="mt-3 text-muted">
              We'll tailor your card to your work. You can change it any time.
            </p>
            <div className="mt-4">
              <RolePicker value={answers.role} onChange={(role) => update({ role })} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="rise">
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Where are you based?</h2>
            <p className="mt-3 text-muted">We picked this from your device. Not right? Change it.</p>

            {changingHome ? (
              <div className="mt-4">
                <CitySearch
                  label="Search for your city"
                  onSelect={(city) => {
                    update({
                      homeZone: city.timeZone,
                      homeLabel: [city.name, city.country].filter(Boolean).join(', '),
                      homeLat: city.latitude,
                      homeLon: city.longitude,
                    })
                    setChangingHome(false)
                  }}
                />
                <button
                  type="button"
                  onClick={() => setChangingHome(false)}
                  className="mt-3 text-sm text-muted hover:text-ink"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-white/80 p-4 ring-2 ring-accent/60">
                <div className="flex min-w-0 items-center gap-3">
                  <MapPinIcon size={26} weight="fill" aria-hidden="true" className="shrink-0 text-accent" />
                  <div className="min-w-0">
                    <p className="truncate font-semibold">
                      {answers.homeLabel || answers.homeZone.split('/').pop().replace(/_/g, ' ')}
                    </p>
                    <p className="text-sm tabular-nums text-muted">
                      {formatTime(now, answers.homeZone)} · {offsetLabel(now, answers.homeZone)}
                    </p>
                  </div>
                </div>
                <button type="button" onClick={() => setChangingHome(true)} className={changeBtn}>
                  Change
                </button>
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="rise">
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">When do you work?</h2>
            <p className="mt-3 text-muted">
              Use times in your own time zone. We use them to show where your day overlaps with
              your clients.
            </p>
            {hasHours && (
              <>
                <div className="mt-5 flex items-center justify-center gap-5 rounded-2xl bg-white/50 p-4 ring-1 ring-black/5">
                  <div className="text-center">
                    <AnalogClock minutes={startMinutes} size={84} />
                    <p className="mt-2 text-sm font-medium">Start, {formatMinutes(startMinutes)}</p>
                  </div>
                  <ArrowRightIcon size={20} aria-hidden="true" className="mb-6 shrink-0 text-muted" />
                  <div className="text-center">
                    <AnalogClock minutes={endMinutes} size={84} />
                    <p className="mt-2 text-sm font-medium">End, {formatMinutes(endMinutes)}</p>
                  </div>
                </div>
                <p className="mt-3 text-center text-sm text-muted">
                  About {formatWorkTime(dayLength)} a day.
                </p>
              </>
            )}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <label className="block min-w-0 text-sm font-medium">
                Start
                <input
                  type="time"
                  value={answers.workStart}
                  onChange={(event) => update({ workStart: event.target.value })}
                  className={timeField}
                />
              </label>
              <label className="block min-w-0 text-sm font-medium">
                End
                <input
                  type="time"
                  value={answers.workEnd}
                  onChange={(event) => update({ workEnd: event.target.value })}
                  className={timeField}
                />
              </label>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="rise">
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Which cities do you work with?</h2>
            <p className="mt-3 text-muted">
              Optional. Add the places where your clients are. You can change this any time.
            </p>
            <div className="mt-4">
              <CitySearch onSelect={addCity} />
            </div>
            {answers.cities.length > 0 && (
              <ul className="mt-4 space-y-2">
                {answers.cities.map((city) => (
                  <li
                    key={city.id}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-white/70 px-4 py-2.5 ring-1 ring-black/5"
                  >
                    <span className="font-medium">
                      {city.name} <span className="text-sm font-normal text-muted">{place(city)}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCity(city.id)}
                      aria-label={`Remove ${city.name}`}
                      className="text-sm text-muted hover:text-ink"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-8 flex items-center gap-3">
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)} className={ghost}>
              Back
            </button>
          )}
          <button type="submit" disabled={!canContinue} className={primary}>
            {step === TOTAL_STEPS ? 'Open my planner' : 'Continue'}
          </button>
        </div>
      </form>
    </main>
  )
}
