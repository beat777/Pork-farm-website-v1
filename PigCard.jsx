import { Link } from 'react-router-dom'

export default function PigCard({ pig }){
  return (
    <div className="card">
      <img src={pig.image} alt={pig.race + ' — porc vivant'} className="card-img" />
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'.75rem', marginTop:'.5rem'}}>
        <div>
          <div style={{fontWeight:700}}>{pig.race}</div>
          <div className="small">Poids: {pig.poids} kg • Sexe: {pig.sexe}</div>
          <div className="small">Éleveur: {pig.eleveurNom} • {pig.localisation}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontWeight:700}}>{pig.prix.toLocaleString('fr-FR')} CFA</div>
          <div><span className="badge">Vivant</span></div>
        </div>
      </div>
      <div style={{display:'flex', gap:'.5rem', marginTop:'.75rem'}}>
        <Link className="btn" to={`/porcs/${pig.id}`}>Détails</Link>
        <Link className="btn btn-outline" to={`/porcs/${pig.id}#devis`}>Demander un devis</Link>
      </div>
    </div>
  )
}
