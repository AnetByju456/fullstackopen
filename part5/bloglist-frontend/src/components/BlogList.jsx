const BlogList = ({ blogs, user }) => (
  <div>
    <h2>blogs</h2>
    <p>{user.name} logged in</p>
    {blogs.map(blog => (
      <div key={blog.id}>
        {blog.title} — {blog.author}
      </div>
    ))}
  </div>
)

export default BlogList