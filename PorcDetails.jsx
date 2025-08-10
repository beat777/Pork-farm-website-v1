import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { loadPigs, loadFarmers, saveDevisRequest } from '../utils.js'

export default function PorcDetails(){
  const { id } = useParams()
  const [pigs, setPigs] = useState([])
  const [farmers, setFarmers] = useState([])

  useEffect(()=>{ loadPigs().then(setPigs); loadFarmers().then(setFarmers)},[])

  const pig = useMemo(()=> pigs.find(p=>p.id===id), [pigs, id])
  const farmer = useMemo(()=> farmers.find(f=>f.id===pig?.eleveurId), [farmers, pig])

  if(!pig) return <div className="card">Chargement…</div>

  return (
    <div className="grid grid-2">
      <div className="card">
        <img className="card-img" src={pig.image} alt={pig.race} />
        <h2 style={{marginBottom:'.3rem'}}>{pig.race} — {pig.sexe}</h2>
        <div className="small">Poids estimé: {pig.poids} kg</div>
        <div className="small">Localisation: {pig.localisation}</div>
        <div style={{marginTop:'.5rem', fontWeight:700}}>{pig.prix.toLocaleString('fr-FR')} CFA</div>
        <div style={{display:'flex', gap:'.5rem', marginTop:'.75rem'}}>
          <span className="tag">Vivant</span>
          <span className="tag">Entier</span>
        </div>
        <div style={{marginTop:'1rem'}} className="small">NB: Le prix indiqué est à titre informatif. Le prix final est confirmé avec l’éleveur selon le poids réel et la logistique.</div>
      </div>
      <div className="card" id="devis">
        <h3>Demande de devis / réservation</h3>
        {farmer && (
          <div className="small" style={{marginBottom:'.5rem'}}>
            Éleveur: <strong>{farmer.nom}</strong> ({farmer.commune}) • Tél: {farmer.telephone}
          </div>
        )}
        <DevisForm pig={pig} farmer={farmer} />
      </div>
    </div>
  )
}

function DevisForm({ pig, farmer }){
  const [nom, setNom] = useState('')
  const [tel, setTel] = useState('')
  const [option, setOption] = useState('élever')
  const [message, setMessage] = useState('')
  const [ok, setOk] = useState(false)

  function onSubmit(e){
    e.preventDefault()
    saveDevisRequest({
      nom, tel, option, message, pigId: pig.id, farmerId: farmer?.id || pig.eleveurId
    })
    setOk(true)
    setNom(''); setTel(''); setMessage('')
  }

  if(ok) return <div className="card" style={{background:'rgba(22,163,74,.15)'}}>Demande envoyée (enregistrée). L’éleveur vous contactera par téléphone/WhatsApp.</div>

  return (
    <form onSubmit={onSubmit} className="grid" style={{gap:'.6rem'}}>
      <div>
        <label className="label">Votre nom</label>
        <input className="input" required value={nom} onChange={e=>setNom(e.target.value)} />
      </div>
      <div>
        <label className="label">Téléphone (WhatsApp si possible)</label>
        <input className="input" required value={tel} onChange={e=>setTel(e.target.value)} />
      </div>
      <div>
        <label className="label">Que souhaitez-vous faire ?</label>
        <select className="input" value={option} onChange={e=>setOption(e.target.value)}>
          <option value="élever">Élever</option>
          <option value="consommer">Consommer</option>
          <option value="autre">Autre / à discuter</option>
        </select>
      </div>
      <div>
        <label className="label">Message (optionnel)</label>
        <textarea className="input" rows="4" placeholder="Ex: besoin de transport, date souhaitée…" value={message} onChange={e=>setMessage(e.target.value)} />
      </div>
      <button className="btn" type="submit">Envoyer la demande</button>
    </form>
  )
}
