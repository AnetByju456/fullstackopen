import { Card, CardContent, Typography, Button, TextField } from '@mui/material'
import { useField } from '../hooks'

const BlogPage = ({ blog, user, handleLike, handleDelete, handleComment }) => {
  const comment = useField('text')

  if (!blog) {
    return <div>blog not found</div>
  }

  const showDeleteButton =
    blog.user && user && blog.user.username === user.username

  const submitComment = (event) => {
    event.preventDefault()
    handleComment(blog.id, comment.value)
    comment.reset()
  }

  const { reset: resetComment, ...commentProps } = comment

  return (
    <Card
      className="blogPage"
      style={{
        marginTop: 20,
        maxWidth: 600,
        marginLeft: 'auto',
        marginRight: 'auto'
      }}
    >
      <CardContent style={{ textAlign: 'center' }}>
        <Typography variant="h5" component="h2" gutterBottom>
          {blog.title}
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          by {blog.author}
        </Typography>
        <Typography variant="body2">
          <a href={blog.url}>{blog.url}</a>
        </Typography>
        <Typography className="blogLikes" style={{ marginTop: 10 }}>
          likes {blog.likes}
          {user && (
            <Button
              size="small"
              variant="outlined"
              onClick={() => handleLike(blog)}
              style={{ marginLeft: 10 }}
            >
              like
            </Button>
          )}
        </Typography>
        <Typography style={{ marginTop: 10 }}>
          added by {blog.user && blog.user.name}
        </Typography>
        {showDeleteButton && (
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={() => handleDelete(blog)}
            style={{ marginTop: 10 }}
          >
            remove
          </Button>
        )}

        <Typography variant="h6" style={{ marginTop: 20 }}>
          comments
        </Typography>
        <form onSubmit={submitComment}>
          <TextField
            label="add a comment"
            size="small"
            {...commentProps}
          />
          <Button type="submit" variant="outlined" style={{ marginLeft: 10 }}>
            add comment
          </Button>
        </form>
        <ul style={{ textAlign: 'left', display: 'inline-block' }}>
          {blog.comments && blog.comments.map((c, index) => (
            <li key={index}>{c}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export default BlogPage