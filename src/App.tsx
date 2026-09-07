import React, { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.tsx'
import Footer from './components/Footer.tsx'
import Home from './pages/Home.tsx'
import ScrollReveal from './components/ScrollReveal.tsx'
const Gallery = lazy(() => import('./pages/Gallery.tsx'))
const Menu = lazy(() => import('./pages/Menu.tsx'))
const About = lazy(() => import('./pages/About.tsx'))
const Contact = lazy(() => import('./pages/Contact.tsx'))

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ScrollReveal />
        <Suspense fallback={<div className="container page-loading" role="status">Loading page…</div>}>
          <div className="page-transition" key={location.pathname}>
            <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
