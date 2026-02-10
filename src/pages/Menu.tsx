import React, { useState } from 'react'

const sampleItems = (prefix: string) => ([
  {id:1, name:`${prefix} Special A`, desc:'Seasonal ingredients and fresh herbs', price:'$12', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'},
  {id:2, name:`${prefix} Special B`, desc:'Chef selection with premium cuts', price:'$14', img: 'https://images.unsplash.com/photo-1555992336-03a55e513324?w=400&h=300&fit=crop'},
  {id:3, name:`${prefix} Classic C`, desc:'House favorite with unique sauce', price:'$16', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'},
  {id:4, name:`${prefix} Taste D`, desc:'Fresh local produce selection', price:'$11', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'},
  {id:5, name:`${prefix} Signature E`, desc:'Grilled to perfection', price:'$18', img: 'https://images.unsplash.com/photo-1555992336-03a55e513324?w=400&h=300&fit=crop'},
  {id:6, name:`${prefix} Deluxe F`, desc:'Premium selection for special ones', price:'$20', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'}
])

const menuCategories = [
  { label: 'Breakfast', key: 'breakfast' },
  { label: 'Lunch', key: 'lunch' },
  { label: 'Dinner', key: 'dinner' },
  { label: 'Bar', key: 'bar' }
]

export default function Menu(){
  const [selectedCategory, setSelectedCategory] = useState('breakfast')
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const categoryData: Record<string, {title: string, items: any[]}> = {
    breakfast: { title: 'Breakfast', items: sampleItems('Breakfast') },
    lunch: { title: 'Lunch', items: sampleItems('Lunch') },
    dinner: { title: 'Dinner', items: sampleItems('Dinner') },
    bar: { title: 'Bar', items: sampleItems('Bar') }
  }

  const current = categoryData[selectedCategory]

  const handleOrder = () => {
    const phone = '+254 798 244 545'
    const message = `I would like to order: ${selectedItem.name}`
    window.location.href = `tel:${phone}`
  }

  if (selectedItem) {
    return (
      <div className="container py-12">
        <button
          onClick={() => setSelectedItem(null)}
          className="mb-6 px-4 py-2 text-primary hover:text-orange-700 transition font-medium"
        >
          ← Back to Menu
        </button>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <img src={selectedItem.img} alt={selectedItem.name} className="w-full h-96 object-cover rounded-lg shadow-lg" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-accent mb-4">{selectedItem.name}</h1>
            <p className="text-lg text-gray-600 mb-6">{selectedItem.desc}</p>
            <div className="bg-green-50 border-l-4 border-accent p-4 rounded mb-8">
              <p className="text-accent font-semibold">⚠️ 50% Deposit Required</p>
              <p className="text-sm text-gray-600 mt-1">A 50% deposit is required to confirm your order. Balance payable upon delivery or pickup.</p>
            </div>
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-5xl font-bold text-primary">{selectedItem.price}</span>
              <span className="text-gray-600">per serving</span>
            </div>
            <button
              onClick={handleOrder}
              className="w-full md:w-auto px-8 py-4 bg-primary hover:bg-orange-700 text-white rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              Call to Order
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-12">
        <h2 className="text-3xl font-bold mb-6 text-accent">Menu</h2>
        
        <div className="mb-8">
          <label htmlFor="category" className="block text-sm font-medium mb-3 text-accent">Select Category:</label>
          <div className="flex flex-wrap gap-2">
            {menuCategories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-6 py-2 rounded-lg font-medium transition ${
                  selectedCategory === cat.key
                    ? 'bg-primary text-white'
                    : 'bg-white text-accent border-2 border-accent hover:bg-accent/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-8 text-accent">{current.title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {current.items.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group text-left transition transform hover:scale-105"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                  <div className="h-48 md:h-56 overflow-hidden bg-gray-100">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="p-4 md:p-6">
                    <div className="flex justify-between items-start gap-3 mb-2">
                      <h4 className="font-bold text-lg text-accent group-hover:text-primary transition flex-1">{item.name}</h4>
                      <span className="text-lg font-bold text-primary whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                    <div className="mt-4 pt-4 border-t border-gray-200 inline-block">
                      <span className="text-primary font-semibold text-sm flex items-center gap-1">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
