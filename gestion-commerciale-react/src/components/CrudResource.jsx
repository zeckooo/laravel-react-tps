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

  async function charger() {
    const res = await fetch(endpoint, { headers })
    if (res.ok) setLignes(await res.json())
    else setMessage(`Erreur de chargement (${res.status})`)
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
    const res = await fetch(editingId ? `${endpoint}/${editingId}` : endpoint, {
      method: editingId ? 'PUT' : 'POST',
      headers,
      body: JSON.stringify(valeurs),
    })
    if (!res.ok) {
      setMessage(await lireErreur(res))
      return
    }
    annuler()
    await charger()
    setMessage('Enregistrement réussi')
  }

  async function supprimer(id) {
    if (!window.confirm('Confirmer la suppression ?')) return
    const res = await fetch(`${endpoint}/${id}`, { method: 'DELETE', headers })
    if (!res.ok) {
      setMessage(await lireErreur(res))
      return
    }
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
