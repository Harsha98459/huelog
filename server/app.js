import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

import { MONGODB_URI } from './utils/config.js'
import { info, error } from './utils/logger.js'
import {
  requestLogger,
  requireAuth,
  unknownEndpoint,
  errorHandler,
} from './utils/middleware.js'

import { registerUser } from './controllers/users.js'
import { login } from './controllers/login.js'
import {
  listEntries,
  createEntry,
  updateEntry,
  deleteEntry,
} from './controllers/entries.js'

const app = express()

// Skip DB connection during tests (NODE_ENV=test)
if (process.env.NODE_ENV !== 'test') {
  info('connecting to MongoDB...')
  mongoose
    .connect(MONGODB_URI)
    .then(() => info('connected to MongoDB'))
    .catch((err) => error('MongoDB connection error:', err.message))
}

app.use(cors())
app.use(express.json())
app.use(requestLogger)

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

app.post('/api/users', registerUser)
app.post('/api/login', login)

app.get('/api/entries', requireAuth, listEntries)
app.post('/api/entries', requireAuth, createEntry)
app.put('/api/entries/:id', requireAuth, updateEntry)
app.delete('/api/entries/:id', requireAuth, deleteEntry)

app.use(unknownEndpoint)
app.use(errorHandler)

export default app