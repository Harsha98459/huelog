import { useState } from 'react'

const PALETTE = [
  '#FF6B6B', '#F59E0B', '#10B981', '#3B82F6',
  '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'
]

export const EntryForm = ({ onSubmit, existingTodayEntry }) => {
  const [selectedColor, setSelectedColor] = useState(null)
  const [note, setNote] = useState('')

  // If today already has an entry, show it instead of the form
  if (existingTodayEntry) {
    return (
      <section aria-labelledby="entry-heading">
        <h2 id="entry-heading">Today&apos;s entry</h2>
        <p style={{ color: '#6b7280', marginTop: '0.5rem' }}>
          You&apos;ve already logged today. Come back tomorrow!
        </p>
        <div className="preview" style={{ marginTop: '1rem' }}>
          <div
            className="preview-swatch"
            style={{ background: existingTodayEntry.colorHex }}
          />
          <p>{existingTodayEntry.note || '(no note)'}</p>
        </div>
      </section>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedColor) return
    const date = new Date().toISOString().slice(0, 10)
    onSubmit({ date, colorHex: selectedColor, note })
    setSelectedColor(null)
    setNote('')
  }

  return (
    <section aria-labelledby="entry-heading">
      <h2 id="entry-heading">Log today&apos;s color</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <fieldset>
          <legend>Pick a color</legend>
          <div className="palette">
            {PALETTE.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setSelectedColor(hex)}
                className={selectedColor === hex ? 'selected' : ''}
                style={{ background: hex }}
                aria-label={`Select color ${hex}`}
              />
            ))}
          </div>
        </fieldset>
        <label htmlFor="note">Note (max 140 characters)</label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={140}
          rows={3}
          placeholder="How did today feel?"
        />
        <button type="submit" disabled={!selectedColor}>
          Save entry
        </button>
      </form>
      <div className="preview">
        <div
          className="preview-swatch"
          style={{ background: selectedColor || '#e5e7eb' }}
        />
        <p>{note.trim() || 'Your preview appears here.'}</p>
      </div>
    </section>
  )
}