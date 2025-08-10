import { useState } from 'react'

export default function Contact(){
  const [ok,setOk]=useState(false)
  const [data,setData]=useState({nom:'', email:'', message:''})
  function submit(e){
    e.preventDefault()
    const key='aep_contact_requests'
    const list=JSON.parse(localStorage.getItem(key)||'[]')
    list.push({ ...data, createdAt: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(list))
    setOk(true); setData({nom:'',email:'',message:''})
  }
  if(ok) return <div className="card" style={{background:'rgba(22,163,74,.15)'}}>Message envoyé. Merci !</div>
  return (
    <div className="grid grid-2">
      <div className="card">
        <h2>Contact</h2>
        <p className="small">Pour toute question ou partenariat institutionnel.</p>
        <p className="small">Email: contact@aep-weplin.ci (à configurer)</p>
      </div>
      <form className="card grid" style={{gap:'.6rem'}} onSubmit={submit}>
        <h3>Nous écrire</h3>
        <input className="input" placeholder="Votre nom" required value={data.nom} onChange={e=>setData({...data, nom:e.target.value})} />
        <input className="input" placeholder="Votre email" type="email" required value={data.email} onChange={e=>setData({...data, email:e.target.value})} />
        <textarea className="input" rows="4" placeholder="Votre message" required value={data.message} onChange={e=>setData({...data, message:e.target.value})} />
        <button className="btn">Envoyer</button>
      </form>
    </div>
  )
}
