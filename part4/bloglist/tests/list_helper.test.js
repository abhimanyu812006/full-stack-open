import assert from 'node:assert/strict'
import { describe, test } from 'node:test'

import { dummy, favoriteBlog, mostBlogs, mostLikes, totalLikes } from '../utils/list_helper.js'

const blogs = [
  { title: 'First', author: 'Edsger W. Dijkstra', likes: 5 },
  { title: 'Second', author: 'Robert C. Martin', likes: 7 },
  { title: 'Third', author: 'Edsger W. Dijkstra', likes: 12 },
  { title: 'Fourth', author: 'Robert C. Martin', likes: 3 },
  { title: 'Fifth', author: 'Robert C. Martin', likes: 1 },
]

test('dummy returns one', () => assert.strictEqual(dummy([]), 1))

describe('blog list helpers', () => {
  test('total likes are summed', () => assert.strictEqual(totalLikes(blogs), 28))
  test('favorite blog has the most likes', () => assert.deepStrictEqual(favoriteBlog(blogs), blogs[2]))
  test('most blogs returns the top author and count', () => {
    assert.deepStrictEqual(mostBlogs(blogs), { author: 'Robert C. Martin', blogs: 3 })
  })
  test('most likes returns the top author and total likes', () => {
    assert.deepStrictEqual(mostLikes(blogs), { author: 'Edsger W. Dijkstra', likes: 17 })
  })
})
