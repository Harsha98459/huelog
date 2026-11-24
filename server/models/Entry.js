import mongoose from 'mongoose'

const entrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: { type: String, required: true },
  colorHex: {
    type: String,
    required: true,
    match: /^#[0-9A-Fa-f]{6}$/,
  },
  note: { type: String, maxlength: 140, default: '' },
  createdAt: { type: Date, default: Date.now },
})

entrySchema.index({ user: 1, date: 1 }, { unique: true })

entrySchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    delete ret.__v
  },
})

export default mongoose.model('Entry', entrySchema)