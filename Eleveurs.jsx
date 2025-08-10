import { useEffect, useState } from 'react'
import { loadFarmers } from '../utils.js'

export default function Eleveurs(){
  const [farmers, setFarmers] = useState([])
  useEffect(()=>{ loadFarmers().then(setFarmers) },[])
  return (
    <div>
      <h2>Éleveurs membres</h2>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Nom</th><th>Commune</th><th>Téléphone</th><th>WhatsApp</th></tr>
          </thead>
          <tbody>
            {farmers.map(f=> (
              <tr key={f.id}>
                <td>{f.nom}</td>
                <td>{f.commune}</td>
                <td>{f.telephone}</td>
                <td>{f.whatsapp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
