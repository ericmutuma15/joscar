import React from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../assets/chef.jpg'

const highPriorityImage = { fetchpriority: 'high' } as Record<string, string>

export default function Hero(){
  return (
    <section className="relative w-full">
      <div className="relative w-full min-h-screen flex items-center justify-center">
        <img src={heroImg} alt="A chef preparing food at Joscar Grill House in Machakos" width="1488" height="980" loading="eager" {...highPriorityImage} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/15"></div>
        <div className="relative z-10 container mx-auto px-4 flex flex-col items-start justify-center h-full py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">Good food, great gatherings in Machakos</h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-xl">Seasonal menus for small dinners and large groups. In-house dining, private events, and outside catering available.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="px-6 py-3 bg-primary hover:bg-orange-700 text-white rounded font-medium transition">Contact for Catering</Link>
              <Link to="/menu" className="px-6 py-3 border-2 border-white text-white hover:bg-white hover:text-gray-900 rounded font-medium transition">View Menu</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
