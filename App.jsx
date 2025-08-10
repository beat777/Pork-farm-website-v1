import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Accueil from './pages/Accueil.jsx'
import Porcs from './pages/Porcs.jsx'
import PorcDetails from './pages/PorcDetails.jsx'
import Eleveurs from './pages/Eleveurs.jsx'
import Partenaire from './pages/Partenaire.jsx'
import Contact from './pages/Contact.jsx'

export default function App(){
  return (
    <div className="app">
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/porcs" element={<Porcs />} />
          <Route path="/porcs/:id" element={<PorcDetails />} />
          <Route path="/eleveurs" element={<Eleveurs />} />
          <Route path="/partenaire" element={<Partenaire />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
