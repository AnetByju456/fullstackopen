import { TextField, Button } from '@mui/material'
import { useField } from '../hooks'

const BlogForm = ({ createBlog }) => {
  const title = useField('text')
  const author = useField('text')
  const url = useField('text')

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({ title: title.value, author: author.value, url: url.value })
    title.reset()
    author.reset()
    url.reset()
  }

  const { reset: resetTitle, ...titleProps } = title
  const { reset: resetAuthor, ...authorProps } = author
  const { reset: resetUrl, ...urlProps } = url

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <div>
          <TextField label="title" placeholder="title" {...titleProps} />
        </div>
        <div>
          <TextField label="author" placeholder="author" {...authorProps} />
        </div>
        <div>
          <TextField label="url" placeholder="url" {...urlProps} />
        </div>
        <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
          create
        </Button>
      </form>
    </div>
  )
}

export default BlogForm