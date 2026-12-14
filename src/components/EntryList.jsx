function EntryCard({ entry }) {
  // Use a fallback cat for entries saved before image codes were added.
  const imageCode = entry.imageCode ?? 404

  return (
    <li className="relative aspect-square overflow-hidden rounded-2xl bg-slate-900 shadow-sm">
      {/* The saved status code selects this entry's image from http.cat. */}
      <img
        className="absolute inset-0 size-full object-cover"
        src={`https://http.cat/${imageCode}`}
        alt={`HTTP ${imageCode} cat for ${entry.mood} mood`}
        loading="lazy"
      />
      <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-slate-950/70 p-3 text-white shadow-lg backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-semibold text-white">{entry.mood}</span>
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-800">
            {entry.scale}/10
          </span>
        </div>
        <p className="mt-1 text-sm text-white/85">
          {entry.day} · {entry.timeOfDay}
        </p>
      </div>
    </li>
  )
}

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
