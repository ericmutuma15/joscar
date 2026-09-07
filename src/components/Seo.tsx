import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { business, siteUrl } from '../lib/site'

type Props = { title: string; description: string; keywords?: string; schema?: Record<string, unknown> }
const setMeta = (selector: string, attribute: string, value: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) { tag = document.createElement('meta'); document.head.appendChild(tag) }
  tag.setAttribute(attribute, selector.includes('property=') ? selector.match(/property="([^"]+)/)?.[1] || '' : selector.match(/name="([^"]+)/)?.[1] || '')
  tag.content = value
}

export default function Seo({ title, description, keywords, schema }: Props) {
  const { pathname } = useLocation()
  useEffect(() => {
    const url = `${siteUrl()}${pathname}`
    document.title = title
    setMeta('meta[name="description"]', 'name', description)
    setMeta('meta[name="robots"]', 'name', 'index, follow, max-image-preview:large')
    if (keywords) setMeta('meta[name="keywords"]', 'name', keywords)
    setMeta('meta[property="og:title"]', 'property', title)
    setMeta('meta[property="og:description"]', 'property', description)
    setMeta('meta[property="og:type"]', 'property', 'website')
    setMeta('meta[property="og:url"]', 'property', url)
    setMeta('meta[name="twitter:card"]', 'name', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', title)
    setMeta('meta[name="twitter:description"]', 'name', description)
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = url
    let ld = document.getElementById('page-schema') as HTMLScriptElement | null
    if (!ld) { ld = document.createElement('script'); ld.id = 'page-schema'; ld.type = 'application/ld+json'; document.head.appendChild(ld) }
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', name: business.name, url: siteUrl() },
      { '@type': 'Restaurant', name: business.name, url: siteUrl(), telephone: business.phone, description: business.description, address: { '@type': 'PostalAddress', addressLocality: 'Machakos', addressCountry: 'KE' } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() }, ...(pathname === '/' ? [] : [{ '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: url }]) ] },
      ...(schema ? [schema] : [])
    ] })
  }, [description, keywords, pathname, schema, title])
  return null
}
