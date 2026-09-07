import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('theme', dark ? 'dark' : 'light') }, [dark])
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  return <button type="button" onClick={() => setDark(value => !value)} aria-label={label} title={label} className="icon-button">
    {dark ? <span aria-hidden="true">☀</span> : <span aria-hidden="true">☾</span>}
  </button>
}
