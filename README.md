# Menty-Heal: React Mood Journal

This React version of Menty-Heal lets you record a mood, its intensity, the
date, and the time of day. The overview shows check-in counts by time of day,
average intensity for each mood, a word cloud based on each mood's total
intensity, and the four latest entries. Every entry also gets a random HTTP Cat
image, meant to add a little joy. Entries stay in React state while the page is
open and reset when it reloads. Loading the cat images requires an internet
connection. Do not enter real patient data.

## Getting started

```bash
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173).

## How the app works

- **Pages:** React Router shows the overview at `/` and the journal at
  `/journal`. The header links switch pages without a full page reload.
- **Page title:** `PageTitle` uses `useEffect` to update the browser tab title
  when the route changes.
- **Form:** The journal form has controlled fields for mood, time of day, date,
  and mood intensity from 1 to 10. React state holds each field while you edit.
- **Entry state:** `App.jsx` owns the shared entry list in React state. Entries
  remain while the page is open and reset after a refresh. The app does not use
  browser storage or connect to the Node.js app or a server.
- **Cat images:** Each entry has a randomly selected HTTP status code saved
  with it. `EntryList.jsx` uses that code to load an image from
  `https://http.cat/<status-code>`. Older entries without a code receive one
  when the app loads. The cats are meant to offer a small moment of uplift.
- **Overview statistics:** The Check-ins card shows the total and counts for
  Morning, Afternoon, Evening, and Night. The average card calculates the mean
  intensity for each mood. Word size is based on the sum of intensity ratings
  for that mood, so both more entries and higher ratings increase its size.
  The overview also shows the four newest entries.
- **Entry cards:** Square cards show the cat image, mood, intensity, date, and
  time of day. The Journal page shows every entry.
- **Styling:** Tailwind CSS styles the pages and makes the form and card grids
  adapt to smaller and larger screens. The form controls have larger tap
  targets, and its fields stack on small screens.
- **Privacy:** Do not enter real patient data.

## Follow one check-in through the code

1. `main.jsx` mounts `<App />` inside the page's `root` element.
2. `App.jsx` starts the shared entry list as an empty array in `useState`.
3. `BrowserRouter` reads the URL and shows `HomePage` at `/` or `JournalPage`
   at `/journal`. `AppHeader` contains the links between them.
4. `JournalPage` passes `onAddEntry` to `EntryForm`. The form keeps its four
   field values in its own `useState` hooks.
5. When the form is submitted, `EntryForm` prevents the browser reload and
   calls `onAddEntry` with a new entry object.
6. `App` adds a random cat image code, puts the entry at the start of the list,
   and updates `entries`. React then renders the new state on both pages.
7. `PageTitle` uses `useEffect` to keep the browser tab title in sync with the
   current route. `HomePage` calculates statistics from `entries`, and
   `EntryList` turns entries into cards.

The key data flow is: **form state -> callback prop -> App state -> page props
-> rendered cards and statistics**. Entries are held in memory only.

## Step 1: Pick a small idea

Keep it simple. A working small project beats a broken big one. Ideas:

- Symptom, vitals or medication logger
- Patient check-in form for a clinic
- Doctor appointment booking
- ...

## Step 2: Work through the checklist (100 points)

| Points | Requirement                               | What to do                                                                                                                    |
| ------ | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 20     | Proper React setup and on-time submission | Already done. Just submit on time and as described in this file.                                                              |
| 20     | React Router with 2+ pages                | React Router is installed for you and the BrowserRouter with Links and Routes is initiated in App. Extend it for more pages!! |
| 10     | Basic styling                             | Use Tailwind classes, e.g. `className="p-4 bg-blue-100 rounded"`. You may use AI to help you styling your project.            |
| 10     | At least 3 components                     | Create them in `src/components/`.                                                                                             |
| 10     | At least 2x `useState`                    | For example a list of entries and the text of an input.                                                                       |
| 10     | Input handling in a form field            | A controlled `<input>` (see below).                                                                                           |
| 10     | At least 1x `useEffect` or `useCallback`  | For example, synchronize the browser tab title with the current route using `useEffect`.                                      |
| 10     | Proper folder structure                   | See below.                                                                                                                    |

## Folder structure

```
src/
  main.jsx
  App.jsx
  index.css
  components/
    AppHeader.jsx
    EntryForm.jsx
    EntryList.jsx
    StatCard.jsx
  pages/
    HomePage.jsx
    JournalPage.jsx
```

`StatCard.jsx` is a generic card component. The current overview uses custom
markup for its statistics cards.

Rules of thumb:

- One component per file, file name starts with a capital letter.
- A page is a component that is shown on a route.
- A component is a smaller piece that a page uses.

## Code examples

### Add a new page

1. Create `src/pages/LogPage.jsx`:

```jsx
export default function LogPage() {
  return <h1 className="text-2xl font-bold p-4">My Log</h1>
}
```

2. Add it in `src/App.jsx`:

```jsx
import LogPage from './pages/LogPage'

<Link to="/log">Log</Link>
<Route path="/log" element={<LogPage />} />
```

### Component with props

```jsx
// src/components/EntryList.jsx
export default function EntryList({ entries }) {
  return (
    <ul>
      {entries.map((entry, index) => (
        <li key={index}>{entry}</li>
      ))}
    </ul>
  )
}
```

Use it: `<EntryList entries={entries} />`

### useState + form input

```jsx
import { useState } from 'react'

export default function EntryForm({ onAdd }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault() // stops the page from reloading
    onAdd(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border p-2"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button className="bg-blue-500 text-white p-2">Add</button>
    </form>
  )
}
```

The page that owns the list:

```jsx
const [entries, setEntries] = useState([])

function addEntry(text) {
  setEntries([...entries, text])
}

<EntryForm onAdd={addEntry} />
<EntryList entries={entries} />
```

### useEffect (update the browser tab title)

```jsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageName = pathname === '/journal' ? 'Journal' : 'Overview'
    document.title = `${pageName} | Menty-Heal`
  }, [pathname])

  return null
}
```

Place `PageTitle` inside `BrowserRouter`. When the route changes, the effect
updates the browser tab title.

## Tips

- Build step by step: get one small thing working, then add the next.
- Never change state directly (`entries.push(...)`). Always use the setter (`setEntries([...entries, x])`).
- Lists in `.map()` need a `key` prop.
- Look at the browser console (F12) when something breaks. The error message usually tells you what is wrong.
- Run `npm run lint` before submitting to catch simple mistakes.
- Don't use real patient data. Use made-up examples.
- Your code may become an exam question, so only submit what you understand. If you use AI, ask it to explain every line.

## Submission

1. Delete the `node_modules` folder (do **not** include it).
2. Zip the project as `a2_<lastname>_<firstname>.zip`.
3. Upload it to eCampus within the time window. There is no late submission.

## AI Log

- **Tool used:** GitHub Copilot in VS Code
- **What I used it for:** Adapting my Menty-Heal journal idea from Node.js to React, including routing, the form, responsive styling, random HTTP Cat images, overview statistics, code comments, and this README.
- **What I learned:** `App` owns the shared entries in React state and passes them to pages through props. The form uses controlled inputs and a callback to add entries. `PageTitle` uses `useEffect` to update the browser tab title when the route changes. Entries reset when the page reloads. The overview groups entries by mood and time of day to calculate averages, word sizes, and counts.
- **Testing:** `npm run lint` and `npm run build` passed.
- **What the AI got wrong:** It initially replaced too much of the starter README. I restored the assignment guidance I wanted to keep.
