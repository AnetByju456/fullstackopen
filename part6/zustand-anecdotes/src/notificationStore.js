import { create } from 'zustand'

const useNotificationStore = create((set) => ({
  notification: '',

  actions: {
    setNotification: (message, seconds) => {
      set({
        notification: message
      })

      setTimeout(() => {
        set({
          notification: ''
        })
      }, seconds * 1000)
    }
  }
}))

export const useNotification = () =>
  useNotificationStore(state => state.notification)

export const useNotificationActions = () =>
  useNotificationStore(state => state.actions)