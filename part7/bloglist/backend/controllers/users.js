import bcrypt from 'bcryptjs'
import express from 'express'

import User from '../models/user.js'

const usersRouter = express.Router()

usersRouter.get('/', async (_request, response, next) => {
  try {
    const users = await User.find({}).populate('notes')
    response.json(users)
  } catch (error) {
    next(error)
  }
})

usersRouter.post('/', async (request, response, next) => {
  try {
    const { username, name, password } = request.body
    if (!username || !password || username.length < 3 || password.length < 3) {
      return response.status(400).json({ error: 'username and password must be at least 3 characters long' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await new User({ username, name, passwordHash }).save()
    return response.status(201).json(user)
  } catch (error) {
    return next(error)
  }
})

export default usersRouter
