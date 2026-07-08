import { useEffect } from 'react'
import { Routes, Route, useNavigate, useParams } from 'react-router-dom'
import LoginPage from './components/LoginPage'
import BlogList from './components/BlogList'
import BlogPage from './components/BlogPage'
import CreateBlogPage from './components/CreateBlogPage'
import Notification from './components/Notification'
import Navigation from './components/Navigation'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import UsersPage from './components/UsersPage'
import UserPage from './components/UserPage'
import { useNotificationActions } from './stores/notificationStore'
import { useBlogs, useBlogActions } from './stores/blogStore'
import { useUser, useUserActions } from './stores/userStore'
import { Container, Typography } from '@mui/material'

const BlogPageWrapper = ({ blogs, user, handleLike, handleDelete, handleComment }) => {
  const { id } = useParams()
  const blog = blogs.find(b => b.id === id)
  return (
    <BlogPage
      blog={blog}
      user={user}
      handleLike={handleLike}
      handleDelete={handleDelete}
      handleComment={handleComment}
    />
  )
}

const App = () => {
  const navigate = useNavigate()
  const { showMessage } = useNotificationActions()
  const blogs = useBlogs()
  const { initializeBlogs, createBlog: storeCreateBlog, likeBlog, deleteBlog, commentBlog } = useBlogActions()
  const user = useUser()
  const { login, logout, initializeUser } = useUserActions()

  useEffect(() => {
    initializeBlogs()
  }, [initializeBlogs])

  useEffect(() => {
    initializeUser()
  }, [initializeUser])

  const handleLogin = async (credentials) => {
    try {
      const loggedUser = await login(credentials)
      showMessage(`welcome back, ${loggedUser.name}`)
    } catch {
      showMessage('wrong username or password')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const createBlog = async (blogObject) => {
    try {
      const newBlog = await storeCreateBlog(blogObject)
      showMessage(`a new blog "${newBlog.title}" by ${newBlog.author} added`)
    } catch {
      showMessage('creating the blog failed')
    }
  }

  const handleLike = async (blog) => {
    try {
      await likeBlog(blog)
    } catch {
      showMessage('updating the blog failed')
    }
  }

  const handleDelete = async (blog) => {
    if (window.confirm(`Remove blog "${blog.title}" by ${blog.author}?`)) {
      try {
        await deleteBlog(blog.id)
        showMessage(`blog "${blog.title}" removed`)
        navigate('/')
      } catch {
        showMessage('removing the blog failed')
      }
    }
  }

  const handleComment = async (id, comment) => {
    try {
      await commentBlog(id, comment)
    } catch {
      showMessage('adding comment failed')
    }
  }

  return (
    <Container>
      <Navigation user={user} handleLogout={handleLogout} />
      <Typography variant="h4" component="h1" style={{ marginTop: 10, marginBottom: 10 }}>
        blogs
      </Typography>
      <Notification />

      <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<LoginPage handleLogin={handleLogin} />} />
          <Route path="/create" element={<CreateBlogPage createBlog={createBlog} />} />
          <Route path="/blogs/:id" element={
            <BlogPageWrapper
              blogs={blogs}
              user={user}
              handleLike={handleLike}
              handleDelete={handleDelete}
              handleComment={handleComment}
            />
          } />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:id" element={<UserPage />} />
          <Route path="/" element={
            user === null
              ? <p>Log in to view blogs</p>
              : <BlogList blogs={blogs} user={user} />
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App