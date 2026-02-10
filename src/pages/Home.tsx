import React from 'react'
import Hero from '../components/Hero.tsx'

export default function Home(){
  return (
    <div>
      <Hero />
      <section className="container py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-6 mb-4">
          <div className="bg-white p-6 rounded shadow border-t-4 border-accent hover:shadow-lg transition">
            <h3 className="font-semibold text-accent">Location</h3>
            <p className="text-sm text-gray-600 mt-2">Centrally located with easy access and on-site parking.</p>
          </div>
          <div className="bg-white p-6 rounded shadow border-t-4 border-primary hover:shadow-lg transition">
            <h3 className="font-semibold text-primary">Food & Catering</h3>
            <p className="text-sm text-gray-600 mt-2">Seasonal menus for small and large groups — in-house dining and outside catering available.</p>
          </div>
          <div className="bg-white p-6 rounded shadow border-t-4 border-accent hover:shadow-lg transition">
            <h3 className="font-semibold text-accent">Bar</h3>
            <p className="text-sm text-gray-600 mt-2">Casual bar area serving cold refreshments and craft beverages.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
