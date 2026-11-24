import jwt from 'jsonwebtoken'
import { JWT_SECRET } from './config.js'
import { info, error } from './logger.js'
import User from '../models/User.js'

export const requestLogger = (req, res, next) => {
  info(req.method, req.path, '- body:', req.body)
  next()
}

export const requireAuth = async (req, res, next) => {
  const auth = req.get('authorization')
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'missing or invalid token' })
  }

  const token = auth.slice(7)
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(401).json({ error: 'user no longer exists' })
    }
    req.user = user
    next()
  } catch (err) {
    return res.status(401).json({ error: 'token invalid or expired' })
  }
}

export const unknownEndpoint = (req, res) => {
  res.status(404).json({ error: 'unknown endpoint' })
}

export const errorHandler = (err, req, res, next) => {
  error(err.message)

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message })
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'invalid token' })
  }

  if (err.name === 'MongoServerError' && err.code === 11000) {
    return res.status(409).json({ error: 'duplicate entry for this date' })
  }

  res.status(500).json({ error: 'something went wrong' })
}