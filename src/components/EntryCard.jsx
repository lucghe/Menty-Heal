export default function EntryCard({ entry }) {
  return (
    <li className="relative aspect-square overflow-hidden rounded-2xl bg-slate-900 shadow-sm">
      {/* The saved status code selects this entry's image from http.cat. */}
      <img
        className="absolute inset-0 size-full object-cover"
        src={`https://http.cat/${entry.imageCode}`}
        alt={`HTTP ${entry.imageCode} cat for ${entry.mood} mood`}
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
