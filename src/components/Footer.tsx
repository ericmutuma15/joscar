import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="site-footer mt-12">
      <div className="container py-8 text-sm text-gray-600 flex flex-col md:flex-row md:justify-between">
        <div>
          <div className="font-semibold text-accent">Joscar Grill House</div>
          <div>Susu Center, Machakos</div>
          <div><a href="tel:+254 798 244 545" className="hover:underline">+254 (798) 244-545</a></div>
          <div className="text-xs text-gray-500 mt-2">In-house & outside catering · Bar service available</div>
          <div className="flex gap-4 mt-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-orange-700 transition" aria-label="Facebook" title="Facebook">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-orange-700 transition" aria-label="Instagram" title="Instagram">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.117.6c-.589.23-1.09.577-1.453.94-.363.363-.71.864-.94 1.453-.267.788-.468 1.659-.527 3.937C1.493 8.333 1.478 8.74 1.478 12c0 3.26.015 3.667.072 4.947.06 2.278.26 3.148.527 3.937.23.589.577 1.09.94 1.453.363.363.864.71 1.453.94.788.267 1.659.468 3.937.527 1.28.057 1.687.072 4.947.072s3.667-.015 4.947-.072c2.278-.06 3.148-.26 3.937-.527.589-.23 1.09-.577 1.453-.94.363-.363.71-.864.94-1.453.267-.788.468-1.659.527-3.937.057-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-2.278-.26-3.148-.527-3.937-.23-.589-.577-1.09-.94-1.453-.363-.363-.864-.71-1.453-.94-.788-.267-1.659-.468-3.937-.527C15.667.015 15.26 0 12 0zm0 2.16c3.203 0 3.585.009 4.849.070 1.171.054 1.805.244 2.227.408.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.354 1.057.408 2.227.06 1.265.070 1.645.070 4.849 0 3.203-.01 3.585-.07 4.849-.054 1.171-.244 1.805-.408 2.227-.217.562-.477.96-.896 1.382-.42.419-.819.679-1.381.896-.422.164-1.057.354-2.227.408-1.265.06-1.645.07-4.849.07-3.203 0-3.585-.01-4.849-.07-1.171-.054-1.805-.244-2.227-.408-.562-.217-.96-.477-1.382-.896-.419-.42-.679-.819-.896-1.381-.164-.422-.354-1.057-.408-2.227-.06-1.265-.07-1.645-.07-4.849 0-3.203.01-3.585.07-4.849.054-1.171.244-1.805.408-2.227.217-.562.477-.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057-.354 2.227-.408 1.265-.06 1.645-.07 4.849-.07zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001Z"/></svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-orange-700 transition" aria-label="TikTok" title="TikTok">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.498 3.71v11.56a5.75 5.75 0 1 1-6.604-5.704c.154-1.337 1.172-2.476 2.486-2.688v3.008a2.25 2.25 0 1 0 2.67 2.26V3.71h2.448z"/></svg>
            </a>
          </div>
        </div>
        <nav className="mt-4 md:mt-0 flex gap-6">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <Link to="/gallery" className="hover:text-primary transition">Gallery</Link>
          <Link to="/menu" className="hover:text-primary transition">Menu</Link>
          <Link to="/about" className="hover:text-primary transition">About</Link>
          <Link to="/contact" className="hover:text-primary transition">Contact</Link>
        </nav>
      </div>
    </footer>
  )
}
