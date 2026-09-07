import React, { useState } from 'react'
import GalleryGrid from '../components/GalleryGrid'
import Lightbox from '../components/Lightbox'
import Seo from '../components/Seo'

export default function Gallery(){
  const [open, setOpen] = useState<{src?:string, alt?:string}>({})
  return (
    <div className="container py-12">
      <Seo title="Gallery | Joscar Grill House in Machakos" description="Browse a gallery of Joscar Grill House, our dining atmosphere and hospitality in Machakos." keywords="Joscar Grill House gallery, Machakos restaurant photos" />
      <h1 className="text-3xl font-semibold mb-6 text-accent">Gallery</h1>
      <div data-reveal><GalleryGrid onOpen={(src,alt)=>setOpen({src,alt})} /></div>
      <Lightbox src={open.src} alt={open.alt} onClose={()=>setOpen({})} />
    </div>
  )
}
