import { useState } from 'react'
import './App.css'
import CrudResource from './components/CrudResource'

const modules = {
  fournisseurs: {
    titre: 'Fournisseurs',
    champs: [
      { name: 'nom', label: 'Nom' },
      { name: 'ville', label: 'Ville' },
    ],
  },
  articles: {
    titre: 'Articles',
    champs: [
      { name: 'designation', label: 'Désignation' },
      { name: 'prix', label: 'Prix (DH)', type: 'number' },
      { name: 'stock', label: 'Stock', type: 'number' },
      { name: 'fournisseur_id', label: 'ID fournisseur', type: 'number', optionnel: true },
    ],
  },
  clients: {
    titre: 'Clients',
    champs: [
      { name: 'nom', label: 'Nom' },
      { name: 'ville', label: 'Ville' },
      { name: 'email', label: 'Email', type: 'email' },
    ],
  },
  commandes: {
    titre: 'Commandes',
    champs: [
      { name: 'numero', label: 'N° commande' },
      { name: 'client_id', label: 'ID client', type: 'number' },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'total', label: 'Total (DH)', type: 'number' },
    ],
  },
}

function App() {
  const [module, setModule] = useState('fournisseurs')
  const courant = modules[module]

  return (
    <main>
      <h1>Gestion commerciale — ISMAGI</h1>
      <nav>
        {Object.entries(modules).map(([cle, m]) => (
          <button key={cle} className={cle === module ? 'active' : ''} onClick={() => setModule(cle)}>
            {m.titre}
          </button>
        ))}
      </nav>
      <h2>Gestion des {courant.titre.toLowerCase()}</h2>
      {/* key force un nouvel état (formulaire, lignes) à chaque changement de module */}
      <CrudResource key={module} endpoint={`/api/${module}`} champs={courant.champs} />
    </main>
  )
}

export default App
