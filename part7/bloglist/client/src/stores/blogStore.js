import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set, get) => ({
  blogs: [],
  actions: {
    initializeBlogs: async () => {
      const blogs = await blogService.getAll()
      set({ blogs })
    },
    createBlog: async (blogObject) => {
      const newBlog = await blogService.create(blogObject)
      set({ blogs: get().blogs.concat(newBlog) })
      return newBlog
    },
    likeBlog: async (blog) => {
      const updatedBlog = {
        user: blog.user ? blog.user.id : null,
        likes: blog.likes + 1,
        author: blog.author,
        title: blog.title,
        url: blog.url,
      }
      const returnedBlog = await blogService.update(blog.id, updatedBlog)
      set({
        blogs: get().blogs.map(b => b.id !== blog.id ? b : returnedBlog)
      })
      return returnedBlog
    },
    deleteBlog: async (id) => {
      await blogService.remove(id)
      set({
        blogs: get().blogs.filter(b => b.id !== id)
      })
    },
    commentBlog: async (id, comment) => {
      const updatedBlog = await blogService.addComment(id, comment)
      set({
        blogs: get().blogs.map(b => b.id !== id ? b : updatedBlog)
      })
    }
  }
}))

export const useBlogs = () => useBlogStore(state => state.blogs)
export const useBlogActions = () => useBlogStore(state => state.actions)