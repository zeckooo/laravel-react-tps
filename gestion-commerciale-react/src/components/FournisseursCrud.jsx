import { useEffect, useState } from 'react'

const headers = { 'Content-Type': 'application/json', Accept: 'application/json' }

async function lireErreur(res) {
  const err = await res.json().catch(() => ({}))
  return err.message ?? `Erreur (${res.status})`
}

function FournisseursCrud() {
  const [lignes, setLignes] = useState([])
  const [nom, setNom] = useState('')
  const [ville, setVille] = useState('')
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)

  async function charger() {
    const res = await fetch('/api/fournisseurs', { headers })
    if (res.ok) setLignes(await res.json())
    else setMessage(`Erreur de chargement (${res.status})`)
  }

  useEffect(() => {
    charger()
  }, [])

  function preparer(row) {
    setEditingId(row.id)
    setNom(row.nom)
    setVille(row.ville)
  }

  async function enregistrer(e) {
    e.preventDefault()
    const url = editingId ? `/api/fournisseurs/${editingId}` : '/api/fournisseurs'
    const res = await fetch(url, {
      method: editingId ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify({ nom, ville }),
    })
    if (!res.ok) {
      setMessage(await lireErreur(res))
      return
    }
    setNom('')
    setVille('')
    setEditingId(null)
    await charger()
    setMessage('Enregistrement réussi')
  }

  async function supprimer(id) {
    if (!window.confirm('Confirmer la suppression ?')) return
    const res = await fetch(`/api/fournisseurs/${id}`, { method: 'DELETE', headers })
    if (!res.ok) {
      setMessage(await lireErreur(res))
      return
    }
    await charger()
    setMessage('Fournisseur supprimé')
  }

  return (
    <>
      <form onSubmit={enregistrer}>
        <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} required />
        <input placeholder="Ville" value={ville} onChange={(e) => setVille(e.target.value)} required />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>
      {message && <p>{message}</p>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Ville</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.nom}</td>
              <td>{row.ville}</td>
              <td>
                <button type="button" onClick={() => preparer(row)}>Modifier</button>{' '}
                <button type="button" onClick={() => supprimer(row.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default FournisseursCrud
