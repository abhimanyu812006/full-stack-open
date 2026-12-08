import express from 'express'

import Blog from '../models/blog.js'
import { userExtractor } from '../utils/middleware.js'

const blogsRouter = express.Router()

blogsRouter.get('/', async (_request, response, next) => {
  try {
    const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 })
    response.json(blogs)
  } catch (error) {
    next(error)
  }
})

blogsRouter.get('/:id', async (request, response, next) => {
  try {
    const blog = await Blog.findById(request.params.id).populate('user', { username: 1, name: 1 })
    if (!blog) return response.status(404).end()
    return response.json(blog)
  } catch (error) {
    return next(error)
  }
})

blogsRouter.post('/', userExtractor, async (request, response, next) => {
  try {
    const blog = new Blog({ ...request.body, user: request.user._id })
    const savedBlog = await blog.save()
    request.user.notes = request.user.notes.concat(savedBlog._id)
    await request.user.save()
    await savedBlog.populate('user', { username: 1, name: 1 })
    response.status(201).json(savedBlog)
  } catch (error) {
    next(error)
  }
})

blogsRouter.put('/:id', async (request, response, next) => {
  try {
    const updatedBlog = await Blog.findByIdAndUpdate(
      request.params.id,
      { title: request.body.title, author: request.body.author, url: request.body.url, likes: request.body.likes },
      { returnDocument: 'after', runValidators: true },
    ).populate('user', { username: 1, name: 1 })
    if (!updatedBlog) return response.status(404).end()
    return response.json(updatedBlog)
  } catch (error) {
    return next(error)
  }
})

blogsRouter.post('/:id/comments', async (request, response, next) => {
  try { const blog = await Blog.findByIdAndUpdate(request.params.id, { $push: { comments: request.body.comment } }, { new: true }).populate('user', { username: 1, name: 1 }); if (!blog) return response.status(404).end(); return response.json(blog) } catch (error) { return next(error) }
})

blogsRouter.delete('/:id', userExtractor, async (request, response, next) => {
  try {
    const blog = await Blog.findById(request.params.id)
    if (!blog) return response.status(404).end()
    if (blog.user.toString() !== request.user._id.toString()) {
      return response.status(403).json({ error: 'only the creator can delete this blog' })
    }

    await Blog.findByIdAndDelete(request.params.id)
    request.user.notes = request.user.notes.filter((noteId) => noteId.toString() !== blog._id.toString())
    await request.user.save()
    return response.status(204).end()
  } catch (error) {
    return next(error)
  }
})

export default blogsRouter
