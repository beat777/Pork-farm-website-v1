import { useEffect, useState } from 'react'
import PigCard from '../components/PigCard.jsx'
import { loadPigs } from '../utils.js'

export default function Porcs(){
  const [pigs, setPigs] = useState([])
  const [q, setQ] = useState('')
  const [sexe, setSexe] = useState('')
  const [minPoids, setMinPoids] = useState('')
  const [maxPoids, setMaxPoids] = useState('')

  useEffect(()=>{
    loadPigs().then(setPigs)
  },[])

  const filtered = pigs.filter(p=>{
    const okQ = q ? (p.race.toLowerCase().includes(q.toLowerCase()) || p.eleveurNom.toLowerCase().includes(q.toLowerCase())) : true
    const okS = sexe ? p.sexe === sexe : true
    const okMin = minPoids ? p.poids >= Number(minPoids) : true
    const okMax = maxPoids ? p.poids <= Number(maxPoids) : true
    return okQ && okS && okMin && okMax
  })

  return (
    <div>
      <h2>Porcs vivants disponibles</h2>
      <div className="filter card">
        <input className="input" placeholder="Rechercher race/éleveur…" value={q} onChange={e=>setQ(e.target.value)} />
        <select value={sexe} onChange={e=>setSexe(e.target.value)}>
          <option value="">Sexe</option>
          <option value="Mâle">Mâle</option>
          <option value="Femelle">Femelle</option>
        </select>
        <input className="input" type="number" placeholder="Poids min (kg)" value={minPoids} onChange={e=>setMinPoids(e.target.value)} />
        <input className="input" type="number" placeholder="Poids max (kg)" value={maxPoids} onChange={e=>setMaxPoids(e.target.value)} />
      </div>
      <div className="grid grid-3">
        {filtered.map(p => <PigCard key={p.id} pig={p} />)}
      </div>
    </div>
  )
}
