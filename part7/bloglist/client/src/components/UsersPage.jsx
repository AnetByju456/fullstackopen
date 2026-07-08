import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material'
import { useUsers, useUserListActions } from '../stores/userListStore'

const UsersPage = () => {
  const users = useUsers()
  const { initializeUsers } = useUserListActions()

  useEffect(() => {
    initializeUsers()
  }, [initializeUsers])

  return (
    <div style={{ marginTop: 20 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Users
      </Typography>
      <TableContainer component={Paper} style={{ maxWidth: 500 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>user</strong></TableCell>
              <TableCell><strong>blogs created</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Link to={`/users/${user.id}`}>{user.name}</Link>
                </TableCell>
                <TableCell>{user.blogs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default UsersPage