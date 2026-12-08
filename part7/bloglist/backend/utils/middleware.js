import jwt from 'jsonwebtoken'

import User from '../models/user.js'
import { SECRET } from '../config.js'

export const unknownEndpoint = (_request, response) => {
  response.status(404).json({ error: 'unknown endpoint' })
}

export const tokenExtractor = (request, _response, next) => {
  const authorization = request.get('authorization')
  request.token = authorization?.startsWith('Bearer ') ? authorization.replace('Bearer ', '') : null
  next()
}

export const userExtractor = async (request, response, next) => {
  try {
    const decodedToken = jwt.verify(request.token, SECRET)
    if (!decodedToken.id) return response.status(401).json({ error: 'token invalid' })

    const user = await User.findById(decodedToken.id)
    if (!user) return response.status(401).json({ error: 'token invalid' })

    request.user = user
    return next()
  } catch (error) {
    return next(error)
  }
}

export const errorHandler = (error, _request, response, next) => {
  console.error(error.message)

  if (error.name === 'ValidationError') return response.status(400).json({ error: error.message })
  if (error.name === 'CastError') return response.status(400).json({ error: 'malformatted id' })
  if (error.name === 'JsonWebTokenError') return response.status(401).json({ error: 'token invalid' })
  if (error.name === 'TokenExpiredError') return response.status(401).json({ error: 'token expired' })
  if (error.code === 11000) return response.status(400).json({ error: 'expected `username` to be unique' })

  return next(error)
}
