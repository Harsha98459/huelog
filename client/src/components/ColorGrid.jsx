export const ColorGrid = ({ entries, onDelete }) => {
  if (entries.length === 0) {
    return <p style={{ color: "#6b7280" }}>No entries yet. Pick a color to start.</p>
  }
  return (
    <div className="color-grid">
      {entries.map((entry) => (
        <div key={entry.id} className="entry-card"
          style={{ background: entry.colorHex }}
          title={`${entry.date}: ${entry.note || "(no note)"}`}>
          <button className="delete-btn"
            onClick={(e) => {
              e.stopPropagation()
              if (confirm("Delete this entry?")) onDelete(entry.id)
            }}
            aria-label="Delete entry">x</button>
          {entry.note || entry.date}
        </div>
      ))}
    </div>
  )
}
