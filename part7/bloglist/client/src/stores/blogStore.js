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
    }
  }
}))

export const useBlogs = () => useBlogStore(state => state.blogs)
export const useBlogActions = () => useBlogStore(state => state.actions)