import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import AppHeader from './components/AppHeader'
import HomePage from './pages/HomePage'
import JournalPage from './pages/JournalPage'

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageName = pathname === '/journal' ? 'Journal' : 'Overview'
    document.title = `${pageName} | Menty-Heal: An HTTP Cats Collab`
  }, [pathname])

  return null
}

// These HTTP status codes choose the cat image for each entry.
const catStatusCodes = [
  100, 101, 102, 103, 200, 201, 202, 203, 204, 205, 206, 207, 208, 214, 226,
  300, 301, 302, 303, 304, 305, 307, 308, 400, 401, 402, 403, 404, 405, 406,
  407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 419, 420, 421,
  422, 423, 424, 425, 426, 428, 429, 431, 444, 450, 451, 495, 496, 497, 498,
  499, 500, 501, 502, 503, 504, 506, 507, 508, 509, 510, 511, 521, 522, 523,
  525, 530, 599,
]

export default function App() {
  // Entries stay in memory and reset when the page reloads.
  const [entries, setEntries] = useState([])

  function addEntry(entry) {
    // Add a random cat code and put the newest entry at the start of the list.
    const randomIndex = Math.floor(Math.random() * catStatusCodes.length)
    const imageCode = catStatusCodes[randomIndex]
    setEntries((currentEntries) => [
      { ...entry, imageCode },
      ...currentEntries,
    ])
  }

  // BrowserRouter keeps the page content in sync with the current URL.
  return (
    <BrowserRouter>
      <PageTitle />
      <div className="min-h-screen bg-[#f7f8f5] text-slate-800">
        <AppHeader />
        <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          {/* Both pages use the same journal entries from this component. */}
          <Routes>
            <Route path="/" element={<HomePage entries={entries} />} />
            <Route
              path="/journal"
              element={<JournalPage entries={entries} onAddEntry={addEntry} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
