import bcrypt from 'bcryptjs'
import express from 'express'
import jwt from 'jsonwebtoken'

import User from '../models/user.js'
import { SECRET } from '../config.js'

const loginRouter = express.Router()

loginRouter.post('/', async (request, response, next) => {
  try {
    const { username, password } = request.body
    const user = await User.findOne({ username })
    const passwordCorrect = user === null ? false : await bcrypt.compare(password ?? '', user.passwordHash)

    if (!(user && passwordCorrect)) return response.status(401).json({ error: 'invalid username or password' })

    const userForToken = { username: user.username, id: user._id.toString() }
    const token = jwt.sign(userForToken, SECRET, { expiresIn: '1h' })
    return response.status(200).json({ token, id: user._id.toString(), username: user.username, name: user.name })
  } catch (error) {
    return next(error)
  }
})

export default loginRouter
