import mongoose from 'mongoose'
import request from 'supertest'
import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest'

import app from '../app.js'
import { connectToDatabase, disconnectFromDatabase } from '../database.js'
import Person from '../models/person.js'

beforeAll(connectToDatabase)
beforeEach(async () => {
  await Person.deleteMany({})
  await Person.create([
    { name: 'Arto Hellas', number: '040-123456' },
    { name: 'Ada Lovelace', number: '039-445323' },
  ])
})
afterAll(disconnectFromDatabase)

describe('phonebook API', () => {
  test('returns all persons', async () => {
    const response = await request(app).get('/api/persons')
    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(2)
  })

  test('creates a valid person', async () => {
    const person = { name: 'Dan Abramov', number: '12-43234345' }
    const response = await request(app).post('/api/persons').send(person)
    expect(response.status).toBe(201)
    expect(response.body.name).toBe(person.name)
  })

  test('rejects a duplicate name and invalid phone number', async () => {
    const duplicate = await request(app).post('/api/persons').send({ name: 'Arto Hellas', number: '040-555555' })
    expect(duplicate.status).toBe(400)

    const invalid = await request(app).post('/api/persons').send({ name: 'Valid Name', number: '1234567' })
    expect(invalid.status).toBe(400)
  })

  test('updates and deletes a person', async () => {
    const persons = await Person.find({})
    const id = persons[0].id
    const update = await request(app).put(`/api/persons/${id}`).send({ name: 'Arto Hellas', number: '050-999999' })
    expect(update.status).toBe(200)
    expect(update.body.number).toBe('050-999999')

    const deletion = await request(app).delete(`/api/persons/${id}`)
    expect(deletion.status).toBe(204)
    expect(await Person.countDocuments({ _id: id })).toBe(0)
  })

  test('returns 404 for an unknown person', async () => {
    const response = await request(app).get(`/api/persons/${new mongoose.Types.ObjectId()}`)
    expect(response.status).toBe(404)
  })
})
