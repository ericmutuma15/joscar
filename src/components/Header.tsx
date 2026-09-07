import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/Designer.png'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' }, { to: '/gallery', label: 'Gallery' }, { to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }
]

export default function Header(){
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)
  const mobileMenu = useRef<HTMLDivElement>(null)
  const loc = useLocation()
  const isActive = (path: string) => loc.pathname === path

  useEffect(() => {
    let frame = 0
    const update = () => { frame = 0; setScrolled(window.scrollY > 20) }
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (frame) window.cancelAnimationFrame(frame) }
  }, [])
  useEffect(() => { setOpen(false) }, [loc.pathname])
  useEffect(() => {
    if (!open) return
    closeButton.current?.focus()
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); return }
      if (event.key !== 'Tab') return
      const focusable = mobileMenu.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!focusable?.length) return
      const first = focusable[0], last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', handleKeydown)
    const previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', handleKeydown); document.body.style.overflow = previousOverflow }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-shell">
        <Link to="/" className="brand-lockup" aria-label="Joscar Grill House home">
          <img src={logo} alt="Joscar Grill House logo" width="2000" height="2000" className="brand-logo" />
          <div className="brand-copy">
            <span>Joscar Grill</span>
            <small>House · Machakos</small>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(item => <Link key={item.to} to={item.to} aria-current={isActive(item.to) ? 'page' : undefined} className={isActive(item.to) ? 'active' : ''}>{item.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link to="/contact" className="nav-cta">Plan an event <span aria-hidden="true">↗</span></Link>
          <ThemeToggle />
          <button aria-label={open ? 'Close navigation' : 'Open navigation'} title={open ? 'Close navigation' : 'Open navigation'} onClick={()=>setOpen(value => !value)} aria-expanded={open} aria-controls="mobile-navigation" className="mobile-trigger">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d={open? 'M6 18L18 6M6 6l12 12' : 'M3 6h18M3 12h18M3 18h18'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu-layer md:hidden" onMouseDown={event => { if (event.target === event.currentTarget) setOpen(false) }}>
          <div ref={mobileMenu} id="mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="mobile-menu-top"><span>Explore Joscar</span><button ref={closeButton} type="button" className="icon-button" aria-label="Close navigation" title="Close navigation" onClick={() => setOpen(false)}>×</button></div>
            <nav aria-label="Mobile navigation">
              {navItems.map((item, index) => <Link key={item.to} to={item.to} style={{ '--link-index': index } as CSSProperties} aria-current={isActive(item.to) ? 'page' : undefined} className={isActive(item.to) ? 'active' : ''}>{item.label}<span aria-hidden="true">↗</span></Link>)}
            </nav>
            <Link to="/contact" className="mobile-cta">Plan an event</Link>
          </div>
        </div>
      )}
    </header>
  )
}
