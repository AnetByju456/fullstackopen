import { useState, useEffect } from 'react'
import LoginForm from './components/LoginForm'
import BlogList from './components/BlogList'
import loginService from './services/logins'
import blogService from './services/blogs'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    blogService.getAll().then(blogs => setBlogs(blogs))
  }, [])

  const handleLogin = async (credentials) => {
    try {
      const loggedUser = await loginService.login(credentials)
      setUser(loggedUser)
    } catch (exception) {
      console.log('wrong credentials')
    }
  }

  if (user === null) {
    return <LoginForm handleLogin={handleLogin} />
  }

  return <BlogList blogs={blogs} user={user} />
}

export default App