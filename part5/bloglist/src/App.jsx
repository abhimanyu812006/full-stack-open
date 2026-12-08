import { useEffect, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import Container from '@mui/material/Container'

import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import LoginForm from './components/LoginForm'
import Navigation from './components/Navigation'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import loginService from './services/login'
import { useNotification } from './hooks/useNotification'

const BlogRoute = ({ blogs, user, onLike, onDelete }) => {
  const { id } = useParams()
  const blog = blogs.find((item) => item.id === id)
  return <BlogView blog={blog} user={user} onLike={onLike} onDelete={onDelete} />
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(() => {
    const savedUser = window.localStorage.getItem('loggedBlogappUser')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const [notification, showNotification] = useNotification()
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(setBlogs).catch(() => showNotification('Unable to load blogs', 'error'))
  }, [])

  const sortedBlogs = useMemo(() => [...blogs].sort((a, b) => b.likes - a.likes), [blogs])

  const handleLogin = async (credentials) => {
    try {
      const loggedUser = await loginService.login(credentials)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      setUser(loggedUser)
      showNotification(`Welcome ${loggedUser.name || loggedUser.username}`)
      navigate('/')
    } catch (error) {
      showNotification(error.response?.data?.error ?? 'invalid username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    navigate('/')
  }

  const addBlog = async (blog) => {
    try {
      const createdBlog = await blogService.create(blog, user)
      setBlogs(blogs.concat(createdBlog))
      showNotification(`Added ${createdBlog.title}`)
      navigate('/')
    } catch (error) {
      showNotification(error.response?.data?.error ?? 'Unable to add blog', 'error')
    }
  }

  const likeBlog = async (blog) => {
    try {
      const updatedBlog = await blogService.update(blog.id, {
        title: blog.title,
        author: blog.author,
        url: blog.url,
        likes: blog.likes + 1,
        user: blog.user?.id ?? blog.user?._id ?? blog.user,
      }, user)
      setBlogs(blogs.map((item) => item.id === blog.id ? updatedBlog : item))
    } catch (error) {
      showNotification(error.response?.data?.error ?? 'Unable to like blog', 'error')
    }
  }

  const deleteBlog = async (blog) => {
    if (!window.confirm(`Remove ${blog.title}?`)) return
    try {
      await blogService.remove(blog.id, user)
      setBlogs(blogs.filter((item) => item.id !== blog.id))
      showNotification(`Removed ${blog.title}`)
      navigate('/')
    } catch (error) {
      showNotification(error.response?.data?.error ?? 'Unable to remove blog', 'error')
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Navigation user={user} onLogout={handleLogout} />
      <Notification {...notification} />
      <Routes>
        <Route path="/" element={<BlogList blogs={sortedBlogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <LoginForm onLogin={handleLogin} />} />
        <Route path="/blogs/:id" element={<BlogRoute blogs={blogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
        <Route path="/new" element={user ? <BlogForm onCreate={addBlog} /> : <Navigate to="/login" />} />
      </Routes>
      {!user && <Togglable buttonLabel="about this app"><p>Bloglist is a local Full Stack Open exercise.</p></Togglable>}
    </Container>
  )
}

export default App
