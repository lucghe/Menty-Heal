import { Link } from 'react-router-dom'
import EntryList from '../components/EntryList'
import StatCard from '../components/StatCard'

export default function HomePage({ entries }) {
  // Count entries in each time period for the Check-ins card.
  const timeOfDayCounts = ['Morning', 'Afternoon', 'Evening', 'Night'].map(
    (time) => ({
      time,
      count: entries.filter((entry) => entry.timeOfDay === time).length,
    }),
  )

  // Group ratings by mood so the averages and word cloud use the same totals.
  const moodTotals = {}
  entries.forEach((entry) => {
    if (!moodTotals[entry.mood]) {
      moodTotals[entry.mood] = { total: 0, count: 0 }
    }
    moodTotals[entry.mood].total += entry.scale
    moodTotals[entry.mood].count += 1
  })
  // The average describes a mood, and the total sets its word cloud size.
  const moodAverages = Object.entries(moodTotals).map(([mood, totals]) => ({
    mood,
    average: (totals.total / totals.count).toFixed(1),
    intensityTotal: totals.total,
    count: totals.count,
  })).sort((first, second) => second.intensityTotal - first.intensityTotal)
  /* Scale word sizes from the smallest size up to the largest mood total.
  Fallback: use 1 when there’s no value to the left; ?? 1 handles a missing value (undefined or null)
  ?. is optional chaining. moodAverages[0]?.intensityTotal means “get intensityTotal if the first item exists; otherwise return undefined.”
  ?? is the nullish coalescing operator. value ?? 1 means “use 1 only if value is null or undefined.” A value of 0 would stay 0.*/
  const maxMoodIntensity = moodAverages[0]?.intensityTotal ?? 1

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-emerald-900 px-6 py-10 text-white sm:px-10 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-200">
          A little space for you
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Menty-Heal
        </h1>
        <p className="mt-4 w-full max-w-2xl text-sm leading-6 text-emerald-100 sm:text-base sm:leading-7">
          Track your mood and intensity over time. The overview shows check-in
          counts by time of day, each mood&apos;s average intensity, and a word
          cloud where larger words represent moods with higher cumulative
          intensity. It also shows your four latest entries. Every check-in
          gets a random HTTP Cat to add a little joy.
        </p>
        <Link
          className="mt-7 inline-flex rounded-xl bg-white px-5 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
          to="/journal"
        >
          Add a check-in
        </Link>
      </section>

      <section aria-label="Journal summary" className="grid gap-4 sm:grid-cols-3">
        <StatCard>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-semibold tracking-tight text-slate-900">
              {entries.length}
            </p>
            <div>
              <p className="text-sm font-medium text-slate-500">Check-ins</p>
              <p className="text-xs text-slate-500">
                Entries in your journal
              </p>
            </div>
          </div>
          <div className="mt-3 border-t border-slate-100 pt-3">
            <p className="mb-2 text-xs font-medium text-slate-500">
              By time of day
            </p>
            <div className="flex flex-wrap gap-2">
              {timeOfDayCounts.map(({ time, count }) => (
                <div
                  key={time}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-50 px-2.5 py-1 text-xs"
                >
                  <span className="font-medium text-slate-700">{time}</span>
                  <span className="font-semibold text-emerald-900">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </StatCard>
        <StatCard>
          <p className="text-sm font-medium text-slate-500">
            Average intensity by mood
          </p>
          {moodAverages.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {moodAverages.map(({ mood, average }) => (
                <div
                  key={mood}
                  className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-slate-700">{mood}</span>
                  <span className="font-semibold text-emerald-900">
                    {average}/10
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              Add a check-in to see mood averages.
            </p>
          )}
        </StatCard>
        <StatCard>
          <p className="text-sm font-medium text-slate-500">Mood word cloud</p>
          {moodAverages.length > 0 ? (
            <div className="mt-2 flex min-h-20 flex-wrap items-center justify-center gap-x-3 gap-y-1">
              {moodAverages.map(({ mood, average, intensityTotal, count }) => (
                <span
                  key={mood}
                  className="font-semibold leading-tight text-emerald-800"
                  style={{
                    fontSize: `${1 + (intensityTotal / maxMoodIntensity) * 1.25}rem`,
                  }}
                  title={`${count} check-ins · average intensity ${average}/10`}
                >
                  {mood}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              Add a check-in to build your mood cloud.
            </p>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Bigger words mean more check-ins and stronger intensity.
          </p>
        </StatCard>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">
              Your journal
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Recent check-ins
            </h2>
          </div>
          {entries.length > 4 && (
            <Link
              className="text-sm font-semibold text-emerald-800 hover:text-emerald-950"
              to="/journal"
            >
              View all
            </Link>
          )}
        </div>
        <EntryList entries={entries.slice(0, 4)} />
      </section>
    </div>
  )
}
