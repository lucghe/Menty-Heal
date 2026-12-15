import EntryCard from './EntryCard'

export default function EntryList({ entries }) {
  if (entries.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
        <p className="font-medium text-slate-800">No check-ins yet</p>
        <p className="mt-1 text-sm text-slate-500">
          Add your first mood entry to start your journal.
        </p>
      </div>
    )
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {/* The id helps React keep each card matched to the right entry. */}
      {entries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} />
      ))}
    </ul>
  )
}
