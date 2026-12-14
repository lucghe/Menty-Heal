import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppHeader from './components/AppHeader'
import HomePage from './pages/HomePage'
import JournalPage from './pages/JournalPage'

// These HTTP status codes choose the cat image for each entry.
const catStatusCodes = [
  200, 201, 204, 301, 302, 400, 401, 403, 404, 418, 429, 500, 501, 502, 503,
  504,
]

export default function App() {
  // Load saved entries once and give older entries a cat code if they do not have one.
  const [entries, setEntries] = useState(() =>
    JSON.parse(localStorage.getItem('menty-heal-entries') || '[]').map(
      (entry) => ({
        ...entry,
        imageCode:
          entry.imageCode ??
          catStatusCodes[Math.floor(Math.random() * catStatusCodes.length)],
      }),
    ),
  )

  // Save the journal whenever its entries change.
  useEffect(() => {
    localStorage.setItem('menty-heal-entries', JSON.stringify(entries))
  }, [entries])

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
