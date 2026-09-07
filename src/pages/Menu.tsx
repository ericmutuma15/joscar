import { useMemo, useState } from 'react'
import menu from '../data/menu.json'
import Seo from '../components/Seo'
import { business } from '../lib/site'

type Period = keyof typeof menu.servicePeriods
type CategoryKey = keyof typeof menu.categories
type MenuItem = { id: string; name: string; price: number; image: string; alt: string; category: string }
const periods: { key: Period; label: string }[] = [{ key: 'breakfast', label: 'Breakfast' }, { key: 'lunch', label: 'Lunch' }, { key: 'dinner', label: 'Dinner' }]
const toItem = ([id, name, price, image]: [string, string, number, string?], category: string): MenuItem => ({
  id,
  name,
  price,
  image: image || `${menu.imageDirectory}${menu.imageOverrides[id as keyof typeof menu.imageOverrides] || `${id}.webp`}`,
  alt: `${name} at Joscar Restaurant`,
  category
})

export default function Menu() {
  const [period, setPeriod] = useState<Period>('breakfast')
  const [query, setQuery] = useState('')
  const categoryKeys = menu.servicePeriods[period] as CategoryKey[]
  const sections = useMemo(() => categoryKeys.map(key => {
    const category = menu.categories[key]
    return { key, name: category.name, note: 'note' in category ? category.note : undefined, items: category.items.map(item => toItem(item as [string, string, number, string?], category.name)).filter(item => item.name.toLowerCase().includes(query.trim().toLowerCase())) }
  }), [categoryKeys, query])
  const resultCount = sections.reduce((total, section) => total + section.items.length, 0)

  return <div className="menu-page"><Seo title="Joscar Grill House Menu | Breakfast, Lunch & Dinner in Machakos" description="Explore Joscar Grill House's breakfast, lunch and dinner menu in Machakos, including main courses, drinks, salads and soups." keywords="Joscar menu, breakfast Machakos, lunch Machakos, dinner Machakos, restaurant menu" schema={{ '@type': 'Menu', name: 'Joscar Grill House Food Menu' }} /><div className="container py-12 md:py-16">
    <header className="menu-intro"><p className="eyebrow">Joscar Restaurant</p><h1>Food menu</h1><p>Choose a service period, then browse the available dishes. All prices are in Kenyan shillings.</p></header>
    <div className="menu-controls"><div className="menu-tabs" role="tablist" aria-label="Menu service period">{periods.map(tab => <button key={tab.key} id={`${tab.key}-tab`} role="tab" aria-selected={period === tab.key} aria-controls={`${tab.key}-panel`} onClick={() => setPeriod(tab.key)} className={period === tab.key ? 'active' : ''}>{tab.label}</button>)}</div><label className="menu-search"><span className="sr-only">Search the {period} menu</span><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search this menu" type="search" /></label></div>
    <div key={period} id={`${period}-panel`} role="tabpanel" aria-labelledby={`${period}-tab`} className="menu-results tab-transition">{sections.map(section => <section key={section.key} data-reveal aria-labelledby={`${period}-${section.key}`} className="menu-section"><div className="menu-section-heading"><div><p className="eyebrow">{period === 'breakfast' ? 'Morning selection' : `${period[0].toUpperCase()}${period.slice(1)} selection`}</p><h2 id={`${period}-${section.key}`}>{section.name}</h2></div>{section.note && <p className="section-note">{section.note}</p>}</div>{section.items.length > 0 && <div className="menu-grid">{section.items.map(item => <article key={item.id} className="menu-card"><img src={item.image} alt={item.alt} width="1488" height="980" loading="lazy" decoding="async" onError={event => { event.currentTarget.src = menu.imagePlaceholder }} /><div className="menu-card-body"><p className="menu-category">{item.category}</p><div className="menu-item-title"><h3>{item.name}</h3><data value={String(item.price)}>KES {item.price}</data></div><a className="order-call" href={`tel:${business.phone}`} aria-label={`Call Joscar Grill House to order ${item.name}`}>Call to order <span aria-hidden="true">↗</span></a></div></article>)}</div>}</section>)}{resultCount === 0 && <div className="empty-state" role="status"><h2>No menu items found</h2><p>Try a different search term or clear the search to see the full {period} menu.</p><button type="button" onClick={() => setQuery('')}>Clear search</button></div>}</div>
  </div></div>
}
