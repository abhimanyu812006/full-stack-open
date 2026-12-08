import assert from 'node:assert/strict'
import { after, before, beforeEach, describe, test } from 'node:test'
import mongoose from 'mongoose'
import request from 'supertest'

import app from '../app.js'
import { connectToDatabase, disconnectFromDatabase } from '../database.js'
import Blog from '../models/blog.js'
import User from '../models/user.js'

const api = request(app)

let rootUser
let rootBlog

before(connectToDatabase)

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})
  rootUser = await User.create({ username: 'root', name: 'Root User', passwordHash: 'not-a-real-password-hash' })
  rootBlog = await Blog.create({
    title: 'HTML is easy',
    author: 'Arto Hellas',
    url: 'https://example.com/html',
    likes: 5,
    user: rootUser._id,
  })
  rootUser.notes = [rootBlog._id]
  await rootUser.save()
})

after(disconnectFromDatabase)

const loginAs = async (username = 'root', password = 'secret') => {
  if (username === 'root') {
    const bcrypt = await import('bcryptjs')
    rootUser.passwordHash = await bcrypt.default.hash(password, 10)
    await rootUser.save()
  }

  const response = await api.post('/api/login').send({ username, password })
  return response.body.token
}

describe('blog API', () => {
  test('returns blogs as JSON with id and populated user', async () => {
    const response = await api.get('/api/blogs').expect(200).expect('Content-Type', /application\/json/)
    assert.strictEqual(response.body.length, 1)
    assert.ok(response.body[0].id)
    assert.strictEqual(response.body[0].user.username, 'root')
  })

  test('requires a token when adding a blog', async () => {
    await api.post('/api/blogs').send({ title: 'No token', url: 'https://example.com/no-token' }).expect(401)
  })

  test('creates a blog with default likes and links it to the user', async () => {
    const token = await loginAs()
    const response = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Async patterns', author: 'Grace Hopper', url: 'https://example.com/async' })
      .expect(201)

    assert.strictEqual(response.body.likes, 0)
    const user = await User.findById(rootUser._id)
    assert.strictEqual(user.notes.length, 2)
  })

  test('rejects a blog without title or url', async () => {
    const token = await loginAs()
    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ url: 'https://example.com' }).expect(400)
    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send({ title: 'Missing URL' }).expect(400)
  })

  test('updates a blog', async () => {
    const response = await api.put(`/api/blogs/${rootBlog.id}`).send({ likes: 42, title: rootBlog.title, url: rootBlog.url }).expect(200)
    assert.strictEqual(response.body.likes, 42)
  })

  test('deletes a blog by its creator', async () => {
    const token = await loginAs()
    await api.delete(`/api/blogs/${rootBlog.id}`).set('Authorization', `Bearer ${token}`).expect(204)
    assert.strictEqual(await Blog.countDocuments({}), 0)
  })

  test('prevents another user from deleting a blog', async () => {
    const other = await User.create({ username: 'other', name: 'Other User', passwordHash: 'hash' })
    const bcrypt = await import('bcryptjs')
    other.passwordHash = await bcrypt.default.hash('secret', 10)
    await other.save()
    const token = (await api.post('/api/login').send({ username: 'other', password: 'secret' })).body.token
    await api.delete(`/api/blogs/${rootBlog.id}`).set('Authorization', `Bearer ${token}`).expect(403)
  })
})

describe('user and login API', () => {
  test('creates users with hashed passwords and lists populated notes', async () => {
    const response = await api.post('/api/users').send({ username: 'mluukkai', name: 'Matti', password: 'secret' }).expect(201)
    assert.ok(response.body.id)
    assert.equal(response.body.passwordHash, undefined)

    const users = await api.get('/api/users').expect(200)
    const createdUser = users.body.find((user) => user.username === 'mluukkai')
    assert.ok(createdUser)
    assert.ok(Array.isArray(createdUser.notes))
  })

  test('rejects invalid and duplicate users', async () => {
    await api.post('/api/users').send({ username: 'ab', password: '12' }).expect(400)
    await api.post('/api/users').send({ username: 'root', password: 'secret' }).expect(400)
  })

  test('login returns a token and rejects wrong credentials', async () => {
    const token = await loginAs()
    assert.ok(token)
    await api.post('/api/login').send({ username: 'root', password: 'wrong' }).expect(401)
  })
})

test('database connection is mongoose based', () => {
  assert.ok(mongoose.connection)
})
