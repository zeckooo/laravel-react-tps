import { useEffect, useState } from 'react'
import DataTable from './DataTable'

const colonnes = [
  { key: 'id', label: 'ID' },
  { key: 'nom', label: 'Nom' },
  { key: 'ville', label: 'Ville' },
]

function FournisseursApi() {
  const [lignes, setLignes] = useState([])
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/fournisseurs', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`)
        return res.json()
      })
      .then(setLignes)
      .catch((e) => {
        if (e.name !== 'AbortError') setErreur(e.message)
      })
    return () => controller.abort()
  }, [])

  if (erreur) return <p role="alert">{erreur}</p>
  return <DataTable colonnes={colonnes} lignes={lignes} />
}

export default FournisseursApi
