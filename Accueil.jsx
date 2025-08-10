import { Link } from 'react-router-dom'

export default function Accueil(){
  return (
    <div className="header-hero">
      <div className="card">
        <h1 className="hero-title">Plateforme des éleveurs de porcs • Côte d’Ivoire</h1>
        <p className="hero-sub">
          AEP‑WEPLIN connecte directement les éleveurs locaux et les clients.
          Achetez des <strong>porcs vivants</strong> (entiers), choisissez de les <strong>élever</strong> ou de les <strong>consommer</strong>.
        </p>
        <div style={{display:'flex', gap:'.75rem', flexWrap:'wrap'}}>
          <Link className="btn" to="/porcs">Voir les porcs disponibles</Link>
          <Link className="btn btn-outline" to="/partenaire">Rejoindre l’association</Link>
        </div>
      </div>
      <div className="card">
        <ul className="small" style={{marginTop:0}}>
          <li>• Ventes en toute transparence (poids, race, prix indicatif).</li>
          <li>• Prise de contact directe avec l’éleveur.</li>
          <li>• Demande de devis et réservation en ligne.</li>
        </ul>
        <div style={{marginTop:'1rem'}}>
          <div className="badge">Note</div>
          <p className="small">Les paiements et la livraison/ramassage se font directement avec l’éleveur. La plateforme facilite la mise en relation.</p>
        </div>
      </div>
    </div>
  )
}
