import { Link, NavLink } from 'react-router-dom'

export default function Nav(){
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Accueil AEP-WEPLIN">
          <span className="logo" />
          <span>AEP‑WEPLIN</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/porcs">Porcs vivants</NavLink>
          <NavLink to="/eleveurs">Éleveurs</NavLink>
          <NavLink to="/partenaire">Devenir partenaire</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/porcs" className="btn">Commander</Link>
        </div>
      </div>
    </nav>
  )
}
