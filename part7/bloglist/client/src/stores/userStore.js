import { create } from 'zustand'
import loginService from '../services/logins'
import blogService from '../services/blogs'

const useUserStore = create((set) => ({
  user: null,
  actions: {
    setUser: (user) => set({ user }),
    login: async (credentials) => {
      const loggedUser = await loginService.login(credentials)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      set({ user: loggedUser })
      return loggedUser
    },
    logout: () => {
      window.localStorage.removeItem('loggedBlogappUser')
      blogService.setToken(null)
      set({ user: null })
    },
    initializeUser: () => {
      const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
      if (loggedUserJSON) {
        const loggedUser = JSON.parse(loggedUserJSON)
        blogService.setToken(loggedUser.token)
        set({ user: loggedUser })
      }
    }
  }
}))

export const useUser = () => useUserStore(state => state.user)
export const useUserActions = () => useUserStore(state => state.actions)