import { useEffect, useState } from 'react'
import DataTable from './DataTable'

const colonnes = [
  { key: 'id', label: 'ID' },
  { key: 'nom', label: 'Nom' },
  { key: 'ville', label: 'Ville' },
]

const headers = { 'Content-Type': 'application/json', Accept: 'application/json' }

function FournisseursCrud() {
  const [lignes, setLignes] = useState([])
  const [nom, setNom] = useState('')
  const [ville, setVille] = useState('')
  const [message, setMessage] = useState('')

  async function charger() {
    const res = await fetch('/api/fournisseurs', { headers })
    if (res.ok) setLignes(await res.json())
    else setMessage(`Erreur de chargement (${res.status})`)
  }

  useEffect(() => {
    charger()
  }, [])

  async function ajouter(e) {
    e.preventDefault()
    const res = await fetch('/api/fournisseurs', {
      method: 'POST',
      headers,
      body: JSON.stringify({ nom, ville }),
    })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      setMessage(err.message ?? `Erreur (${res.status})`)
      return
    }
    setNom('')
    setVille('')
    await charger()
    setMessage('Fournisseur ajouté')
  }

  return (
    <>
      <form onSubmit={ajouter}>
        <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
        <input placeholder="Ville" value={ville} onChange={(e) => setVille(e.target.value)} required />
        <button type="submit">Ajouter</button>
      </form>
      {message && <p>{message}</p>}
      <DataTable colonnes={colonnes} lignes={lignes} />
    </>
  )
}

export default FournisseursCrud
