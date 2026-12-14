import { Link, NavLink } from 'react-router-dom'

// NavLink gives this function isActive so the current page can be highlighted.
const linkClass = ({ isActive }) =>
  `rounded-full px-2 py-2 text-xs font-medium transition sm:px-4 sm:text-sm ${
    isActive
      ? 'bg-emerald-100 text-emerald-900'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`

export default function AppHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Menty-Heal: An HTTP Cat Collab"
        >
          {/* This text monogram is styled with Tailwind instead of an image file. */}
          <span
            className="flex size-10 items-center justify-center rounded-2xl bg-emerald-700 font-sans text-base font-black tracking-tight text-white sm:text-lg"
            aria-hidden="true"
          >
            mh
          </span>
          <span>
            <span className="block text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              Menty-Heal
            </span>
            <span className="block text-[11px] leading-tight text-slate-500 sm:text-xs">
              An HTTP Cats Collab
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>
            Overview
          </NavLink>
          <NavLink to="/journal" className={linkClass}>
            Journal
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
