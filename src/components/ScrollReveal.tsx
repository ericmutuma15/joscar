import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    const observeElements = () => document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach(element => observer.observe(element))
    observeElements()
    const mutations = new MutationObserver(observeElements)
    mutations.observe(document.querySelector('main') || document.body, { childList: true, subtree: true })
    return () => { observer.disconnect(); mutations.disconnect() }
  }, [pathname])
  return null
}
