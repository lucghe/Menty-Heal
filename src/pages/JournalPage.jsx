import EntryForm from '../components/EntryForm'
import EntryList from '../components/EntryList'

export default function JournalPage({ entries, onAddEntry }) {
  // App passes this page the shared entries and the function for adding one.
  return (
    <div className="space-y-10">
      <div className="max-w-4xl space-y-10">
        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">
            Your personal journal
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Mood check-in
          </h1>
          <p className="mt-2 text-slate-600">
            Record how you feel and how strong that feeling is today.
          </p>
        </section>

        <EntryForm onAddEntry={onAddEntry} />
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-slate-900">
          All check-ins <span className="text-slate-400">({entries.length})</span>
        </h2>
        <EntryList entries={entries} />
      </section>
    </div>
  )
}
