import { TextField, Button } from '@mui/material'
import { useField } from '../hooks'

const LoginForm = ({ handleLogin }) => {
  const username = useField('text')
  const password = useField('password')

  const onSubmit = async (event) => {
    event.preventDefault()
    await handleLogin({ username: username.value, password: password.value })
    username.reset()
    password.reset()
  }

  const { reset: resetUsername, ...usernameProps } = username
  const { reset: resetPassword, ...passwordProps } = password

  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={onSubmit}>
        <div>
          <TextField
            label="username"
            placeholder="username"
            {...usernameProps}
          />
        </div>
        <div>
          <TextField
            label="password"
            placeholder="password"
            {...passwordProps}
          />
        </div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
          login
        </Button>
      </form>
    </div>
  )
}

export default LoginForm