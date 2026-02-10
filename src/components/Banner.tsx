import React from 'react'
import BG from '../assets/chef.jpg'

export default function Banner(){
  return (
    <section 
      className="relative w-full py-16 md:py-24 bg-cover bg-center"
      style={{backgroundImage: `url(${BG})`}}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white">Where Great Taste Meets Great Company</h1>
      </div>
    </section>
  )
}
