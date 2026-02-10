import React from 'react'
import ContactForm from '../components/ContactForm'
import mapImg from '../assets/map.png'
export default function Contact(){
  return (
    <div className="container py-12">
      <h2 className="text-2xl font-semibold mb-6">Contact</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <ContactForm />
        </div>
        <div>
          <h3 className="font-semibold">Visit</h3>
          <p className="text-gray-600">Behind Susu Center, Machakos</p>
          <p className="mt-4">Phone: <a href="tel:+254 798 244 545" className="text-primary hover:underline font-medium">+254 (798) 244-545</a></p>
          <div className="mt-6 rounded overflow-hidden shadow-lg"><img src={mapImg} alt="Location map" className="w-full h-48 object-cover scale-125" /></div>
          <div className="mt-6 border-l-4 border-accent pl-4 text-gray-700">
            <h4 className="font-semibold text-accent">Catering</h4>
            <p className="text-sm">We provide in-house and outside catering services for events of all sizes. Contact us for menus and quotes.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
