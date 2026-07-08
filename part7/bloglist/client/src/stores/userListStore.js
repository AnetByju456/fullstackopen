import { create } from 'zustand'
import userService from '../services/users'

const useUserListStore = create((set) => ({
  users: [],
  actions: {
    initializeUsers: async () => {
      const users = await userService.getAll()
      set({ users })
    }
  }
}))

export const useUsers = () => useUserListStore(state => state.users)
export const useUserListActions = () => useUserListStore(state => state.actions)