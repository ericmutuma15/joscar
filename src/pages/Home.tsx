import React from 'react'
import Hero from '../components/Hero.tsx'
import Seo from '../components/Seo.tsx'

export default function Home(){
  return (
    <div>
      <Seo title="Joscar Grill House | Dining & Catering in Machakos" description="Joscar Grill House offers in-house dining, outside catering and bar service behind Susu Center in Machakos, Kenya." keywords="Joscar Grill House, Machakos restaurant, catering, dining" />
      <Hero />
      <section className="container py-16 md:py-20" data-reveal>
        <div className="grid md:grid-cols-3 gap-6 mb-4">
          <div className="bg-white p-6 rounded shadow border-t-4 border-accent hover:shadow-lg transition">
            <h2 className="font-semibold text-accent">Location</h2>
            <p className="text-sm text-gray-600 mt-2">Find us behind Susu Center in Machakos.</p>
          </div>
          <div className="bg-white p-6 rounded shadow border-t-4 border-primary hover:shadow-lg transition">
            <h2 className="font-semibold text-primary">Food & Catering</h2>
            <p className="text-sm text-gray-600 mt-2">Seasonal menus for small and large groups — in-house dining and outside catering available.</p>
          </div>
          <div className="bg-white p-6 rounded shadow border-t-4 border-accent hover:shadow-lg transition">
            <h2 className="font-semibold text-accent">Bar</h2>
            <p className="text-sm text-gray-600 mt-2">Casual bar area serving cold refreshments and craft beverages.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
