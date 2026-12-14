import { useState } from 'react'

const moods = ['Happy', 'Calm', 'Okay', 'Anxious', 'Low', 'Stressed']
const timesOfDay = ['Morning', 'Afternoon', 'Evening', 'Night']

// Use the local date so the form starts on the user's calendar day.
function getToday() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export default function EntryForm({ onAddEntry }) {
  // React state controls the values shown in each form field.
  const [mood, setMood] = useState('Calm')
  const [scale, setScale] = useState(5)
  const [day, setDay] = useState(getToday)
  const [timeOfDay, setTimeOfDay] = useState('Morning')

  function handleSubmit(event) {
    event.preventDefault()
    // Send the completed entry to App, which owns the shared journal list.
    onAddEntry({
      id: crypto.randomUUID(),
      mood,
      scale,
      day,
      timeOfDay,
    })
    // Clear the form after the entry has been added.
    setMood('Calm')
    setScale(5)
    setDay(getToday())
    setTimeOfDay('Morning')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
          Check in with yourself
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          How are you feeling?
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          A quick check-in can help you notice how your days are going.
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Mood
          {/* Keep the native picker for mobile and add a styled arrow. */}
          <div className="relative">
            <select
              className="min-h-14 w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 pr-11 text-base font-medium text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              value={mood}
              onChange={(event) => setMood(event.target.value)}
            >
              {moods.map((moodOption) => (
                <option key={moodOption} value={moodOption}>
                  {moodOption}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Time of day
          <div className="relative">
            <select
              className="min-h-14 w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 pr-11 text-base font-medium text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              value={timeOfDay}
              onChange={(event) => setTimeOfDay(event.target.value)}
            >
              {timesOfDay.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Date
          <input
            className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base font-medium text-slate-800 outline-none transition hover:border-slate-300 focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-100"
            type="date"
            value={day}
            onChange={(event) => setDay(event.target.value)}
            required
          />
        </label>

        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Mood intensity <span className="font-normal text-slate-500">({scale}/10)</span>
          {/* Range input values are strings, so convert the score to a number. */}
          <input
            className="mt-1 h-10 w-full cursor-pointer accent-emerald-700"
            type="range"
            min="1"
            max="10"
            value={scale}
            onChange={(event) => setScale(Number(event.target.value))}
            aria-label={`Mood intensity: ${scale} out of 10`}
          />
          <span className="flex justify-between text-xs font-normal text-slate-500">
            <span>Low</span>
            <span>High</span>
          </span>
        </label>
      </div>

      <button
        className="mt-8 min-h-14 w-full rounded-2xl bg-emerald-700 px-6 font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 sm:w-auto"
        type="submit"
      >
        Save check-in
      </button>
    </form>
  )
}
