import React from 'react'

type Props = {
  src?: string
  alt?: string
  onClose: () => void
}

export default function Lightbox({src, alt, onClose}: Props){
  if(!src) return null
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="max-w-4xl w-full p-4">
        <img src={src} alt={alt} className="w-full h-auto rounded" />
      </div>
    </div>
  )
}
