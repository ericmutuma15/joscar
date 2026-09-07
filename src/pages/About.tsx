import React from 'react'
import aboutImg from '../assets/chef.jpg'
import Seo from '../components/Seo'

export default function About(){
  return (
    <div className="container py-12">
      <Seo title="About Joscar Grill House | Hospitality in Machakos" description="Learn about Joscar Grill House, a Machakos restaurant for in-house dining, outside catering and memorable gatherings." keywords="about Joscar Grill House, Machakos hospitality, catering" />
      <h1 className="text-3xl font-semibold mb-4 text-accent">About Joscar Grill House</h1>
      <div className="md:flex gap-6 items-start" data-reveal>
        <div className="md:w-1/2">
          <p className="text-gray-600">Joscar Grill House is a modern restaurant focused on great food and gatherings. We cater for intimate dinners and large events with tailored menus and attentive service.</p>
          <section className="mt-6">
            <h2 className="font-semibold text-primary">Highlights</h2>
            <ul className="list-disc ml-6 mt-2 text-gray-600">
              <li>Seasonal menu crafted with local ingredients</li>
              <li>In-house and outside catering</li>
              <li>Bar with cold refreshments and curated cocktails</li>
            </ul>
          </section>
        </div>
        <div className="md:w-1/2 mt-6 md:mt-0">
          <div className="rounded overflow-hidden shadow-lg">
            <img src={aboutImg} alt="Chef at work at Joscar Grill House" width="1488" height="980" loading="lazy" decoding="async" className="w-full h-96 object-cover" />
          </div>
        </div>
      </div>
    </div>
  )
}
