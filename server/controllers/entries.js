import Entry from '../models/Entry.js'

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export const listEntries = async (req, res) => {
  const { from, to } = req.query
  const filter = { user: req.user._id }

  if (from || to) {
    filter.date = {}
    if (from) filter.date.$gte = from
    if (to) filter.date.$lte = to
  }

  const entries = await Entry.find(filter).sort({ date: -1 })
  res.json(entries)
}

export const createEntry = async (req, res) => {
  const { date, colorHex, note } = req.body

  if (!date || !DATE_RE.test(date)) {
    return res.status(400).json({ error: 'date must be YYYY-MM-DD' })
  }
  if (!colorHex) {
    return res.status(400).json({ error: 'colorHex required' })
  }

  const entry = await Entry.create({
    user: req.user._id,
    date,
    colorHex,
    note: note || '',
  })
  res.status(201).json(entry)
}

export const updateEntry = async (req, res) => {
  const entry = await Entry.findOne({
    _id: req.params.id,
    user: req.user._id,
  })
  if (!entry) return res.status(404).json({ error: 'entry not found' })

  if (req.body.colorHex !== undefined) entry.colorHex = req.body.colorHex
  if (req.body.note !== undefined) entry.note = req.body.note

  await entry.save()
  res.json(entry)
}

export const deleteEntry = async (req, res) => {
  const result = await Entry.deleteOne({
    _id: req.params.id,
    user: req.user._id,
  })
  if (result.deletedCount === 0) {
    return res.status(404).json({ error: 'entry not found' })
  }
  res.status(204).end()
}