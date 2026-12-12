import { useEffect, useState } from 'react'

const headers = { 'Content-Type': 'application/json', Accept: 'application/json' }

const vide = (champs) => Object.fromEntries(champs.map((c) => [c.name, '']))

async function lireErreur(res) {
  const err = await res.json().catch(() => ({}))
  return err.message ?? `Erreur (${res.status})`
}

function CrudResource({ endpoint, champs }) {
  const [lignes, setLignes] = useState([])
  const [valeurs, setValeurs] = useState(() => vide(champs))
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  // Renvoie la réponse si tout va bien, sinon affiche le message et renvoie null.
  async function appel(url, options) {
    try {
      const res = await fetch(url, { headers, ...options })
      if (res.ok) return res
      setMessage(await lireErreur(res))
    } catch {
      setMessage('Serveur injoignable')
    }
    return null
  }

  async function charger() {
    const res = await appel(endpoint)
    if (res) setLignes(await res.json())
  }

  useEffect(() => {
    charger()
  }, [endpoint])

  function preparer(row) {
    setEditingId(row.id)
    setValeurs(Object.fromEntries(champs.map((c) => [c.name, row[c.name] ?? ''])))
  }

  function annuler() {
    setEditingId(null)
    setValeurs(vide(champs))
  }

  async function enregistrer(e) {
    e.preventDefault()
    const res = await appel(editingId ? `${endpoint}/${editingId}` : endpoint, {
      method: editingId ? 'PUT' : 'POST',
      body: JSON.stringify(valeurs),
    })
    if (!res) return
    annuler()
    await charger()
    setMessage('Enregistrement réussi')
  }

  async function supprimer(id) {
    if (!window.confirm('Confirmer la suppression ?')) return
    if (!(await appel(`${endpoint}/${id}`, { method: 'DELETE' }))) return
    await charger()
    setMessage('Enregistrement supprimé')
  }

  return (
    <>
      <form onSubmit={enregistrer}>
        {champs.map((c) => (
          <input
            key={c.name}
            type={c.type ?? 'text'}
            step={c.type === 'number' ? 'any' : undefined}
            placeholder={c.label}
            aria-label={c.label}
            value={valeurs[c.name]}
            onChange={(e) => setValeurs({ ...valeurs, [c.name]: e.target.value })}
            required={!c.optionnel}
          />
        ))}
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
        {editingId && (
          <button type="button" onClick={annuler}>Annuler</button>
        )}
      </form>
      {message && <p role="status">{message}</p>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            {champs.map((c) => (
              <th key={c.name}>{c.label}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              {champs.map((c) => (
                <td key={c.name}>{row[c.name]}</td>
              ))}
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

export default CrudResource
