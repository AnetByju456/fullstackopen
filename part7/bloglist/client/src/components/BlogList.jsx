import { Link } from 'react-router-dom'

const BlogList = ({ blogs, user }) => {
   
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>blogs</h2>
      <p>{user.name} logged in</p>
      {sortedBlogs.map(blog => (
        <div key={blog.id} className="blog">
          <Link to={`/blogs/${blog.id}`}>{blog.title}</Link> {blog.author}
        </div>
      ))}
    </div>
  )
}

export default BlogList