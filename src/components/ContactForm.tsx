import React, { useState } from 'react'

export default function ContactForm(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [message,setMessage] = useState('')
  const [status,setStatus] = useState<'idle'|'success'|'error'>('idle')

  const submit = (e: React.FormEvent) =>{
    e.preventDefault()
    if(!name || !email || !message){
      setStatus('error')
      return
    }
    setTimeout(()=> setStatus('success'), 600)
  }

  return (
    <form onSubmit={submit} className="space-y-4 max-w-xl">
      <div>
        <label className="block text-sm">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 block w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm">Message</label>
        <textarea value={message} onChange={e=>setMessage(e.target.value)} rows={4} className="mt-1 block w-full border rounded px-3 py-2" />
      </div>
      <div>
        <button type="submit" className="px-4 py-2 bg-primary text-white rounded">Send</button>
      </div>
      {status==='success' && <div className="text-green-600">Message sent (demo)</div>}
      {status==='error' && <div className="text-red-600">Please fill the required fields.</div>}
    </form>
  )
}
