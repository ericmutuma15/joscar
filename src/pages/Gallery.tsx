import React, { useState } from 'react'
import GalleryGrid from '../components/GalleryGrid'
import Lightbox from '../components/Lightbox'

export default function Gallery(){
  const [open, setOpen] = useState<{src?:string, alt?:string}>({})
  return (
    <div className="container py-12">
      <h2 className="text-2xl font-semibold mb-6 text-accent">Gallery</h2>
      <GalleryGrid onOpen={(src,alt)=>setOpen({src,alt})} />
      <Lightbox src={open.src} alt={open.alt} onClose={()=>setOpen({})} />
    </div>
  )
}
