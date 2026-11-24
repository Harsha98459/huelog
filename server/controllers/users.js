import bcrypt from 'bcrypt'
import User from '../models/User.js'

export const registerUser = async (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' })
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'password must be at least 6 characters' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ username, passwordHash })
  res.status(201).json(user)
}