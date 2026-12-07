import { useState } from 'react'
import './App.css'
import DataTable from './components/DataTable'
import { fournisseurs, articles, clients, commandes } from './data'

const pages = {
  fournisseurs: {
    titre: 'Fournisseurs',
    lignes: fournisseurs,
    colonnes: [
      { key: 'id', label: 'ID' },
      { key: 'nom', label: 'Nom' },
      { key: 'ville', label: 'Ville' },
    ],
  },
  articles: {
    titre: 'Articles',
    lignes: articles,
    colonnes: [
      { key: 'id', label: 'ID' },
      { key: 'designation', label: 'Désignation' },
      { key: 'prix', label: 'Prix (DH)' },
      { key: 'stock', label: 'Stock' },
    ],
  },
  clients: {
    titre: 'Clients',
    lignes: clients,
    colonnes: [
      { key: 'id', label: 'ID' },
      { key: 'nom', label: 'Nom' },
      { key: 'ville', label: 'Ville' },
      { key: 'email', label: 'Email' },
    ],
  },
  commandes: {
    titre: 'Commandes',
    lignes: commandes,
    colonnes: [
      { key: 'numero', label: 'N° commande' },
      { key: 'client', label: 'Client' },
      { key: 'date', label: 'Date' },
      { key: 'total', label: 'Total (DH)' },
    ],
  },
}

function App() {
  const [page, setPage] = useState('fournisseurs')
  const courante = pages[page]

  return (
    <main>
      <h1>Gestion commerciale — ISMAGI</h1>
      <nav>
        {Object.entries(pages).map(([cle, p]) => (
          <button key={cle} className={cle === page ? 'active' : ''} onClick={() => setPage(cle)}>
            {p.titre}
          </button>
        ))}
      </nav>
      <h2>{courante.titre}</h2>
      <DataTable colonnes={courante.colonnes} lignes={courante.lignes} />
    </main>
  )
}

export default App
