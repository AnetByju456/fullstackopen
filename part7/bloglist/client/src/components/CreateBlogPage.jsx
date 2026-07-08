import { useNavigate } from 'react-router-dom'
import BlogForm from './BlogForm'

const CreateBlogPage = ({ createBlog }) => {
  const navigate = useNavigate()

  const create = async (blogObject) => {
    await createBlog(blogObject)
    navigate('/')
  }

  return <BlogForm createBlog={create} />
}

export default CreateBlogPage
