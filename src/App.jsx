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
  200, 201, 204, 301, 302, 400, 401, 403, 404, 418, 429, 500, 501, 502, 503,
  504,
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
