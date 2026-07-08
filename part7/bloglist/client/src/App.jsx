import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useParams } from 'react-router-dom'
import LoginPage from './components/LoginPage'
import BlogList from './components/BlogList'
import BlogPage from './components/BlogPage'
import CreateBlogPage from './components/CreateBlogPage'
import Notification from './components/Notification'
import Navigation from './components/Navigation'
import ErrorBoundary from './components/ErrorBoundary'
import loginService from './services/logins'
import blogService from './services/blogs'
import { Container } from '@mui/material'
import NotFound from './components/NotFound'

const BlogPageWrapper = ({ blogs, user, handleLike, handleDelete }) => {
  const { id } = useParams()
  const blog = blogs.find((b) => b.id === id)
  return (
    <BlogPage
      blog={blog}
      user={user}
      handleLike={handleLike}
      handleDelete={handleDelete}
    />
  )
}

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then((blogs) => setBlogs(blogs))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  const showMessage = (text) => {
    setMessage(text)
    setTimeout(() => setMessage(null), 5000)
  }

  const handleLogin = async (credentials) => {
    try {
      const loggedUser = await loginService.login(credentials)
      window.localStorage.setItem(
        'loggedBlogappUser',
        JSON.stringify(loggedUser)
      )
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      showMessage(`welcome back, ${loggedUser.name}`)
    } catch {
      showMessage('wrong username or password')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    blogService.setToken(null)
    navigate('/')
  }

  const createBlog = async (blogObject) => {
    try {
      const newBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(newBlog))
      showMessage(`a new blog "${newBlog.title}" by ${newBlog.author} added`)
    } catch {
      showMessage('creating the blog failed')
    }
  }

  const handleLike = async (blog) => {
    const updatedBlog = {
      user: blog.user ? blog.user.id : null,
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url
    }

    try {
      const returnedBlog = await blogService.update(blog.id, updatedBlog)
      setBlogs(blogs.map((b) => (b.id !== blog.id ? b : returnedBlog)))
    } catch {
      showMessage('updating the blog failed')
    }
  }

  const handleDelete = async (blog) => {
    if (window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)) {
      try {
        await blogService.remove(blog.id)
        setBlogs(blogs.filter((b) => b.id !== blog.id))
        showMessage(`blog "${blog.title}" removed`)
        navigate('/')
      } catch {
        showMessage('removing the blog failed')
      }
    }
  }

  return (
    <Container>
      <Navigation user={user} handleLogout={handleLogout} />
      <h1>blogs</h1>

      <Notification message={message} />

      <ErrorBoundary>
        <Routes>
          <Route
            path="/login"
            element={<LoginPage handleLogin={handleLogin} />}
          />
          <Route
            path="/create"
            element={<CreateBlogPage createBlog={createBlog} />}
          />
          <Route
            path="/blogs/:id"
            element={
              <BlogPageWrapper
                blogs={blogs}
                user={user}
                handleLike={handleLike}
                handleDelete={handleDelete}
              />
            }
          />

          <Route
            path="/"
            element={
              user === null ? (
                <p>Log in to view blogs</p>
              ) : (
                <BlogList blogs={blogs} user={user} />
              )
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
