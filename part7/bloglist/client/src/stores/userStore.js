import { create } from 'zustand'
import loginService from '../services/logins'
import blogService from '../services/blogs'
import persistentUser from '../services/persistentUser'

const useUserStore = create((set) => ({
  user: null,
  actions: {
    setUser: (user) => set({ user }),
    login: async (credentials) => {
      const loggedUser = await loginService.login(credentials)
      persistentUser.saveUser(loggedUser)
      blogService.setToken(loggedUser.token)
      set({ user: loggedUser })
      return loggedUser
    },
    logout: () => {
      persistentUser.removeUser()
      blogService.setToken(null)
      set({ user: null })
    },
    initializeUser: () => {
      const loggedUser = persistentUser.getUser()
      if (loggedUser) {
        blogService.setToken(loggedUser.token)
        set({ user: loggedUser })
      }
    }
  }
}))

export const useUser = () => useUserStore(state => state.user)
export const useUserActions = () => useUserStore(state => state.actions)