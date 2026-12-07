function DataTable({ colonnes, lignes }) {
  return (
    <table>
      <thead>
        <tr>
          {colonnes.map((c) => (
            <th key={c.key}>{c.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {lignes.map((ligne) => (
          <tr key={ligne.id}>
            {colonnes.map((c) => (
              <td key={c.key}>{ligne[c.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default DataTable
