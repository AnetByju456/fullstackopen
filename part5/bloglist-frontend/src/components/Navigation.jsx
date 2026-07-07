import { Link } from 'react-router-dom'

const Navigation = ({ user, handleLogout }) => {
  return (
    <div>
      <Link to="/">blogs</Link>
      {' '}
      {user === null
        ? <Link to="/login">login</Link>
        : (
          <span>
            <Link to="/create">new blog</Link>
            {' '}
            <button onClick={handleLogout}>logout</button>
          </span>
        )
      }
    </div>
  )
}

export default Navigation