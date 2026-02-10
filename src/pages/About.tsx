import React from 'react'
import aboutImg from '../assets/chef.jpg'

export default function About(){
  return (
    <div className="container py-12">
      <h2 className="text-2xl font-semibold mb-4 text-accent">About</h2>
      <div className="md:flex gap-6 items-start">
        <div className="md:w-1/2">
          <p className="text-gray-600">Joscar Grill House is a modern restaurant focused on great food and gatherings. We cater for intimate dinners and large events with tailored menus and attentive service.</p>
          <section className="mt-6">
            <h3 className="font-semibold text-primary">Highlights</h3>
            <ul className="list-disc ml-6 mt-2 text-gray-600">
              <li>Seasonal menu crafted with local ingredients</li>
              <li>In-house and outside catering</li>
              <li>Bar with cold refreshments and curated cocktails</li>
            </ul>
          </section>
        </div>
        <div className="md:w-1/2 mt-6 md:mt-0">
          <div className="rounded overflow-hidden shadow-lg">
            <img src={aboutImg} alt="Joscar Grill House" className="w-full h-96 object-cover" />
          </div>
        </div>
      </div>
    </div>
  )
}
