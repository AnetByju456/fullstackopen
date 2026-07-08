import { Alert } from '@mui/material'

const Notification = ({ message }) => {
  if (message === null) {
    return null
  }

  const isError =
    message.toLowerCase().includes('fail') ||
    message.toLowerCase().includes('wrong')

  return (
    <Alert
      severity={isError ? 'error' : 'success'}
      style={{ marginTop: 10, marginBottom: 10 }}
    >
      {message}
    </Alert>
  )
}

export default Notification
