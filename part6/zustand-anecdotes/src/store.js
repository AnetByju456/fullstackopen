import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: '',

  actions: {
    initializeAnecdotes: async () => {
      const anecdotes = await anecdoteService.getAll()

      set({
        anecdotes
      })
    },

    vote: async id => {
      const anecdote = useAnecdoteStore
        .getState()
        .anecdotes.find(a => a.id === id)

      const updatedAnecdote = {
        ...anecdote,
        votes: anecdote.votes + 1
      }

      const returnedAnecdote = await anecdoteService.update(updatedAnecdote)

      set(state => ({
        anecdotes: state.anecdotes.map(anecdote =>
          anecdote.id === id
            ? returnedAnecdote
            : anecdote
        )
      }))
    },

    addAnecdote: async content => {
      const newAnecdote = await anecdoteService.createNew(content)

      set(state => ({
        anecdotes: state.anecdotes.concat(newAnecdote)
      }))
    },

    deleteAnecdote: async id => {
      await anecdoteService.remove(id)

      set(state => ({
        anecdotes: state.anecdotes.filter(
          anecdote => anecdote.id !== id
        )
      }))
    },

    setFilter: filter =>
      set({
        filter
      })
  }
}))

export const useAnecdotes = () =>
  useAnecdoteStore(state => state.anecdotes)

export const useFilter = () =>
  useAnecdoteStore(state => state.filter)

export const useAnecdoteActions = () =>
  useAnecdoteStore(state => state.actions)

export default useAnecdoteStore