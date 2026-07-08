import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Button } from '@mui/material'

const Navigation = ({ user, handleLogout }) => {
  const hoverStyle = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/" sx={hoverStyle}>
          blogs
        </Button>
        <Button color="inherit" component={Link} to="/users" sx={hoverStyle}>
          users
        </Button>
        {user === null ? (
          <Button color="inherit" component={Link} to="/login" sx={hoverStyle}>
            login
          </Button>
        ) : (
          <>
            <Button
              color="inherit"
              component={Link}
              to="/create"
              sx={hoverStyle}
            >
              new blog
            </Button>
            <Button color="inherit" onClick={handleLogout} sx={hoverStyle}>
              logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Navigation