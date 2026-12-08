import cors from 'cors'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import Person from './models/person.js'
import { errorHandler, unknownEndpoint } from './utils/middleware.js'
import { requestLogger } from './utils/morgan.js'

const app = express()
const currentDirectory = path.dirname(fileURLToPath(import.meta.url))

app.use(cors())
app.use(express.json())
app.use(requestLogger)

app.get('/api/persons', async (_request, response, next) => {
  try {
    const persons = await Person.find({})
    response.json(persons)
  } catch (error) {
    next(error)
  }
})

app.get('/api/persons/:id', async (request, response, next) => {
  try {
    const person = await Person.findById(request.params.id)
    if (!person) return response.status(404).end()
    return response.json(person)
  } catch (error) {
    return next(error)
  }
})

app.get('/info', async (_request, response, next) => {
  try {
    const count = await Person.countDocuments({})
    response.send(`<p>Phonebook has info for ${count} people</p><p>${new Date()}</p>`)
  } catch (error) {
    next(error)
  }
})

app.post('/api/persons', async (request, response, next) => {
  try {
    const existingPerson = await Person.findOne({ name: request.body.name?.trim() })
    if (existingPerson) return response.status(400).json({ error: 'name must be unique' })

    const person = new Person({
      name: request.body.name,
      number: request.body.number,
    })
    const savedPerson = await person.save()
    response.status(201).json(savedPerson)
  } catch (error) {
    next(error)
  }
})

app.put('/api/persons/:id', async (request, response, next) => {
  try {
    const existingPerson = await Person.findOne({ name: request.body.name?.trim() })
    if (existingPerson && existingPerson.id !== request.params.id) {
      return response.status(400).json({ error: 'name must be unique' })
    }

    const updatedPerson = await Person.findByIdAndUpdate(
      request.params.id,
      { name: request.body.name, number: request.body.number },
      { returnDocument: 'after', runValidators: true, context: 'query' },
    )
    if (!updatedPerson) return response.status(404).end()
    return response.json(updatedPerson)
  } catch (error) {
    return next(error)
  }
})

app.delete('/api/persons/:id', async (request, response, next) => {
  try {
    const deletedPerson = await Person.findByIdAndDelete(request.params.id)
    if (!deletedPerson) return response.status(404).end()
    return response.status(204).end()
  } catch (error) {
    return next(error)
  }
})

app.use(express.static(path.join(currentDirectory, 'public')))
app.use(unknownEndpoint)
app.use(errorHandler)

export default app
