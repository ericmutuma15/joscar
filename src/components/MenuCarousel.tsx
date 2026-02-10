import React, { useState } from 'react'

type Item = {id:number, name:string, desc:string, price:string, img:string}

type Props = {
  title: string
  items: Item[]
}

export default function MenuCarousel({title, items}: Props){
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => setCurrentIndex((currentIndex + 1) % items.length)
  const prev = () => setCurrentIndex((currentIndex - 1 + items.length) % items.length)

  const currentItem = items[currentIndex]

  return (
    <section className="mb-8">
      <h3 className="text-xl font-semibold mb-6">{title}</h3>
      
      <div className="relative">
        {/* Desktop buttons on edges */}
        <button
          onClick={prev}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 items-center justify-center bg-accent hover:bg-green-700 text-white rounded-full transition z-10"
          aria-label="Previous item"
        >
          ←
        </button>

        <article className="w-full md:w-[400px] mx-auto bg-white rounded-lg shadow p-6">
          <div className="h-64 md:h-80 bg-gray-100 rounded overflow-hidden mb-4">
            <img src={currentItem.img} alt={currentItem.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex justify-between items-start gap-3">
            <div className="flex-1">
              <div className="font-semibold text-lg">{currentItem.name}</div>
              <div className="text-sm text-gray-500 mt-1">{currentItem.desc}</div>
            </div>
            <div className="text-lg font-semibold text-gray-700">{currentItem.price}</div>
          </div>
        </article>

        <button
          onClick={next}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 items-center justify-center bg-accent hover:bg-green-700 text-white rounded-full transition z-10"
          aria-label="Next item"
        >
          →
        </button>
      </div>

      {/* Mobile horizontal scroll */}
      <div className="md:hidden overflow-x-auto pb-4 -mx-4 px-4">
        <div className="flex gap-4 min-w-min">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`flex-shrink-0 w-56 bg-white rounded-lg shadow p-4 text-left transition ${
                idx === currentIndex ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className="h-40 bg-gray-100 rounded overflow-hidden mb-3">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1">
                  <div className="font-semibold text-sm">{item.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
                </div>
                <div className="text-sm font-semibold text-gray-700">{item.price}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition ${
              idx === currentIndex ? 'bg-accent' : 'bg-gray-300'
            }`}
            aria-label={`Go to item ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
