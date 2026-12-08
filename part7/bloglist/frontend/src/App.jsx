import { useEffect, useMemo } from 'react'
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
import persistentUser from './services/persistentUser'
import { useBlogStore } from './state/store'
import ErrorBoundary from './components/ErrorBoundary'
import Users from './components/Users'
import UserView from './components/UserView'

const BlogRoute = ({ blogs, user, onLike, onDelete }) => {
  const { id } = useParams()
  const blog = blogs.find((item) => item.id === id)
  return <BlogView blog={blog} user={user} onLike={onLike} onDelete={onDelete} />
}

const App = () => {
  const { blogs, user, setBlogs, setUser, addBlog: storeAdd, replaceBlog, removeBlog: storeRemove } = useBlogStore()
  const [notification, showNotification] = useNotification()
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then(setBlogs).catch(() => showNotification('Unable to load blogs', 'error'))
  }, [])

  const sortedBlogs = useMemo(() => [...blogs].sort((a, b) => b.likes - a.likes), [blogs])

  const handleLogin = async (credentials) => {
    try {
      const loggedUser = await loginService.login(credentials)
      persistentUser.saveUser(loggedUser)
      setUser(loggedUser)
      showNotification(`Welcome ${loggedUser.name || loggedUser.username}`)
      navigate('/')
    } catch (error) {
      showNotification(error.response?.data?.error ?? 'invalid username or password', 'error')
    }
  }

  const handleLogout = () => {
    persistentUser.removeUser()
    setUser(null)
    navigate('/')
  }

  const addBlog = async (blog) => {
    try {
      const createdBlog = await blogService.create(blog, user)
      storeAdd(createdBlog)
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
      replaceBlog(updatedBlog)
    } catch (error) {
      showNotification(error.response?.data?.error ?? 'Unable to like blog', 'error')
    }
  }

  const deleteBlog = async (blog) => {
    if (!window.confirm(`Remove ${blog.title}?`)) return
    try {
      await blogService.remove(blog.id, user)
      storeRemove(blog.id)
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
      <ErrorBoundary><Routes>
        <Route path="/" element={<BlogList blogs={sortedBlogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <LoginForm onLogin={handleLogin} />} />
        <Route path="/blogs/:id" element={<BlogRoute blogs={blogs} user={user} onLike={likeBlog} onDelete={deleteBlog} />} />
        <Route path="/new" element={user ? <BlogForm onCreate={addBlog} /> : <Navigate to="/login" />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserView />} />
        <Route path="*" element={<p>Page not found</p>} />
      </Routes></ErrorBoundary>
      {!user && <Togglable buttonLabel="about this app"><p>Bloglist is a local Full Stack Open exercise.</p></Togglable>}
    </Container>
  )
}

export default App
