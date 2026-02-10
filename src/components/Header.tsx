import React, {useState} from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/Designer.png'

export default function Header(){
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const isActive = (path: string) => loc.pathname === path

  return (
    <header className="sticky top-0 bg-white/90 backdrop-blur z-40 border-b">
      <div className="container flex items-center justify-between py-2 md:py-3">
        <Link to="/" className="flex items-center gap-2 md:gap-3">
          <img src={logo} alt="Joscar Grill House" className="h-14 md:h-20 w-auto" />
          <div className="hidden sm:block">
            <div className="font-bold text-accent text-lg md:text-xl">Joscar Grill</div>
            <div className="hidden md:block font-semibold text-gray-600 text-xs md:text-sm">House</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className={isActive('/')? 'text-primary font-medium' : 'hover:underline'}>Home</Link>
          <Link to="/gallery" className={isActive('/gallery')? 'text-primary font-medium' : 'hover:underline'}>Gallery</Link>
          <Link to="/menu" className={isActive('/menu')? 'text-primary font-medium' : 'hover:underline'}>Menu</Link>
          <Link to="/about" className={isActive('/about')? 'text-primary font-medium' : 'hover:underline'}>About</Link>
          <Link to="/contact" className={isActive('/contact')? 'text-primary font-medium' : 'hover:underline'}>Contact</Link>
        </nav>

        <div className="md:hidden">
          <button aria-label="menu" onClick={()=>setOpen(v=>!v)} className="p-2 rounded border">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d={open? 'M6 18L18 6M6 6l12 12' : 'M3 6h18M3 12h18M3 18h18'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container py-4 flex flex-col gap-3">
            <Link to="/" onClick={()=>setOpen(false)} className={isActive('/')? 'text-primary font-medium' : ''}>Home</Link>
            <Link to="/gallery" onClick={()=>setOpen(false)} className={isActive('/gallery')? 'text-primary font-medium' : ''}>Gallery</Link>
            <Link to="/menu" onClick={()=>setOpen(false)} className={isActive('/menu')? 'text-primary font-medium' : ''}>Menu</Link>
            <Link to="/about" onClick={()=>setOpen(false)} className={isActive('/about')? 'text-primary font-medium' : ''}>About</Link>
            <Link to="/contact" onClick={()=>setOpen(false)} className={isActive('/contact')? 'text-primary font-medium' : ''}>Contact</Link>
          </div>
        </div>
      )}
    </header>
  )
}
