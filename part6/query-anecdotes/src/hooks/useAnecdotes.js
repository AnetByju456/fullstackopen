import {
  useQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query'

import anecdoteService from '../services/anecdotes'
import { useNotify } from '../NotificationContext'

const useAnecdotes = () => {
  const queryClient = useQueryClient()
  const notify = useNotify()

  const anecdotesQuery = useQuery({
    queryKey: ['anecdotes'],
    queryFn: anecdoteService.getAnecdotes,
    retry: false
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: anecdoteService.createAnecdote,
    onSuccess: (newAnecdote) => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
      notify(`anecdote '${newAnecdote.content}' created`)
    },
    onError: () => {
      notify('too short anecdote, must have length 5 or more')
    }
  })

  const voteMutation = useMutation({
    mutationFn: anecdoteService.updateAnecdote,
    onSuccess: (votedAnecdote) => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
      notify(`anecdote '${votedAnecdote.content}' voted`)
    }
  })

  const createAnecdote = content => {
    newAnecdoteMutation.mutate(content)
  }

  const voteAnecdote = anecdote => {
    voteMutation.mutate({
      ...anecdote,
      votes: anecdote.votes + 1
    })
  }

  return {
    anecdotesQuery,
    createAnecdote,
    voteAnecdote
  }
}

export default useAnecdotes