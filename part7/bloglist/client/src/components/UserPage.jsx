import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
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
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage