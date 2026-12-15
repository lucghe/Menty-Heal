import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageName = pathname === '/journal' ? 'Journal' : 'Overview'
    document.title = `${pageName} | Menty-Heal: An HTTP Cats Collab`
  }, [pathname])

  return null
}
