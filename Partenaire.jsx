import { useState } from 'react'

export default function Partenaire(){
  const [sent, setSent] = useState(false)
  const [data, setData] = useState({ nom:'', ferme:'', commune:'', tel:'', message:'' })
  function submit(e){
    e.preventDefault()
    const key='aep_partner_requests'
    const list=JSON.parse(localStorage.getItem(key)||'[]')
    list.push({ ...data, createdAt: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(list))
    setSent(true); setData({ nom:'', ferme:'', commune:'', tel:'', message:'' })
  }
  if(sent) return <div className="card" style={{background:'rgba(22,163,74,.15)'}}>Demande envoyée. Nous vous recontacterons sous peu.</div>
  return (
    <div className="grid grid-2">
      <div className="card">
        <h2>Rejoindre l’association</h2>
        <p className="small">Vous êtes éleveur de porcs en Côte d’Ivoire ? Rejoignez AEP‑WEPLIN pour vendre plus facilement et accéder à la formation.</p>
        <ul className="small">
          <li>• Mise en relation avec des clients locaux</li>
          <li>• Visibilité de vos porcs disponibles</li>
          <li>• Badges de confiance (vérification d’identité, avis…)</li>
        </ul>
      </div>
      <form onSubmit={submit} className="card grid" style={{gap:'.6rem'}}>
        <h3>Demande d’adhésion</h3>
        <input className="input" placeholder="Votre nom" required value={data.nom} onChange={e=>setData({...data, nom:e.target.value})} />
        <input className="input" placeholder="Nom de la ferme" required value={data.ferme} onChange={e=>setData({...data, ferme:e.target.value})} />
        <input className="input" placeholder="Commune / Localisation" required value={data.commune} onChange={e=>setData({...data, commune:e.target.value})} />
        <input className="input" placeholder="Téléphone" required value={data.tel} onChange={e=>setData({...data, tel:e.target.value})} />
        <textarea className="input" rows="4" placeholder="Message (optionnel)" value={data.message} onChange={e=>setData({...data, message:e.target.value})} />
        <button className="btn">Envoyer</button>
      </form>
    </div>
  )
}
