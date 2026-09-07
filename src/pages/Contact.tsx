import React from 'react'
import ContactForm from '../components/ContactForm'
import mapImg from '../assets/map.png'
import Seo from '../components/Seo'
export default function Contact(){
  return (
    <div className="container py-12">
      <Seo title="Contact Joscar Grill House | Reservations & Catering in Machakos" description="Contact Joscar Grill House behind Susu Center, Machakos for dining enquiries, reservations and in-house or outside catering." keywords="contact Joscar Grill House, Machakos catering, restaurant reservations" />
      <h1 className="text-3xl font-semibold mb-6">Contact Joscar Grill House</h1>
      <div className="grid md:grid-cols-2 gap-8" data-reveal>
        <div>
          <ContactForm />
        </div>
        <div>
          <h2 className="font-semibold">Visit</h2>
          <p className="text-gray-600">Behind Susu Center, Machakos</p>
          <p className="mt-4">Phone: <a href="tel:+254 798 244 545" className="text-primary hover:underline font-medium">+254 (798) 244-545</a></p>
          <div className="mt-6 rounded overflow-hidden shadow-lg"><img src={mapImg} alt="Map showing Joscar Grill House behind Susu Center in Machakos" width="1276" height="528" loading="lazy" decoding="async" className="w-full h-48 object-cover scale-125" /></div>
          <div className="mt-6 border-l-4 border-accent pl-4 text-gray-700">
            <h3 className="font-semibold text-accent">Catering</h3>
            <p className="text-sm">We provide in-house and outside catering services for events of all sizes. Contact us for menus and quotes.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
