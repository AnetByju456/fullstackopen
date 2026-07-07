const BlogPage = ({ blog, user, handleLike, handleDelete }) => {
  if (!blog) {
    return <div>blog not found</div>
  }

  const showDeleteButton = blog.user && user && blog.user.username === user.username

  return (
    <div className="blogPage">
      <h2>{blog.title} by {blog.author}</h2>
      <a href={blog.url}>{blog.url}</a>
      <p className="blogLikes">
        likes {blog.likes}
        {user && (
          <button onClick={() => handleLike(blog)}>like</button>
        )}
      </p>
      <p>added by {blog.user && blog.user.name}</p>
      {showDeleteButton && (
        <button onClick={() => handleDelete(blog)}>remove</button>
      )}
    </div>
  )
}

export default BlogPage