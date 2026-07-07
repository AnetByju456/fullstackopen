import { Link } from 'react-router-dom'

const Navigation = ({ user, handleLogout }) => {
  return (
    <div>
      <Link to="/">blogs</Link>
      {' '}
      {user === null
        ? <Link to="/login">login</Link>
        : <button onClick={handleLogout}>logout</button>
      }
    </div>
  )
}

export default Navigation