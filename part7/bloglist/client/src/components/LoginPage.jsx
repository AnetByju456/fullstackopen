import { useNavigate } from 'react-router-dom'
import LoginForm from './LoginForm'

const LoginPage = ({ handleLogin }) => {
  const navigate = useNavigate()

  const login = async (credentials) => {
    await handleLogin(credentials)
    navigate('/')
  }

  return <LoginForm handleLogin={login} />
}

export default LoginPage
