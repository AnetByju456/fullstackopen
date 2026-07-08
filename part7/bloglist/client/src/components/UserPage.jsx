import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card, CardContent, Typography, List, ListItem, ListItemText } from '@mui/material'
import { useUsers, useUserListActions } from '../stores/userListStore'

const UserPage = () => {
  const { id } = useParams()
  const users = useUsers()
  const { initializeUsers } = useUserListActions()

  useEffect(() => {
    if (users.length === 0) {
      initializeUsers()
    }
  }, [users.length, initializeUsers])

  const user = users.find(u => u.id === id)

  if (!user) {
    return <div>loading...</div>
  }

  return (
    <Card style={{ marginTop: 20, maxWidth: 500 }}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          {user.name}
        </Typography>
        <Typography variant="h6" style={{ marginTop: 10 }}>
          added blogs
        </Typography>
        <List>
          {user.blogs.map(blog => (
            <ListItem key={blog.id} disableGutters>
              <ListItemText>
                <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
              </ListItemText>
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  )
}

export default UserPage