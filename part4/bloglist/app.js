import cors from 'cors'
import express from 'express'
import morgan from 'morgan'

import blogsRouter from './controllers/blogs.js'
import loginRouter from './controllers/login.js'
import usersRouter from './controllers/users.js'
import { errorHandler, tokenExtractor, unknownEndpoint } from './utils/middleware.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'))
app.use(tokenExtractor)

app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)

app.use(unknownEndpoint)
app.use(errorHandler)

export default app
