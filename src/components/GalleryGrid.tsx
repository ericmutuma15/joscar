import React from 'react'

type Props = {
  onOpen: (src: string, alt?: string) => void
}

const images = ['/img1.svg','/img2.svg','/img1.svg','/img2.svg','/img1.svg','/img2.svg']

export default function GalleryGrid({onOpen}: Props){
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((src,i)=> (
        <button key={i} onClick={()=>onOpen(src, `Gallery image ${i+1}`)} className="block">
          <img src={src} alt={`gallery ${i+1}`} className="w-full h-40 object-cover rounded shadow-sm" />
        </button>
      ))}
    </div>
  )
}
