import React from 'react'

type Props = {
  src?: string
  alt?: string
  onClose: () => void
}

export default function Lightbox({src, alt, onClose}: Props){
  if(!src) return null
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={onClose}>
      <div className="max-w-4xl w-full p-4">
        <button type="button" onClick={onClose} aria-label="Close gallery image" title="Close" className="icon-button float-right mb-2">×</button>
        <img src={src} alt={alt} className="w-full h-auto rounded" />
      </div>
    </div>
  )
}
