export const dummy = (_blogs) => 1

export const totalLikes = (blogs) => blogs.reduce((sum, blog) => sum + blog.likes, 0)

export const favoriteBlog = (blogs) => blogs.reduce((favorite, blog) => (
  blog.likes > favorite.likes ? blog : favorite
))

const countBy = (blogs, field) => {
  const counts = blogs.reduce((result, blog) => {
    const key = blog[field]
    result[key] = (result[key] ?? 0) + 1
    return result
  }, {})

  return Object.entries(counts).reduce((top, [key, count]) => (
    count > top.count ? { key, count } : top
  ), { key: '', count: 0 })
}

export const mostBlogs = (blogs) => {
  const result = countBy(blogs, 'author')
  return { author: result.key, blogs: result.count }
}

export const mostLikes = (blogs) => {
  const likesByAuthor = blogs.reduce((result, blog) => {
    result[blog.author] = (result[blog.author] ?? 0) + blog.likes
    return result
  }, {})

  const result = Object.entries(likesByAuthor).reduce((top, [author, likes]) => (
    likes > top.likes ? { author, likes } : top
  ), { author: '', likes: 0 })

  return result
}
