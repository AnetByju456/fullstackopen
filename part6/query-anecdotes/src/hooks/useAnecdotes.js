import {
  useQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query'

import anecdoteService from '../services/anecdotes'

const useAnecdotes = () => {
  const queryClient = useQueryClient()

  const anecdotesQuery = useQuery({
    queryKey: ['anecdotes'],
    queryFn: anecdoteService.getAnecdotes,
    retry: false
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: anecdoteService.createAnecdote,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['anecdotes']
      })
    }
  })

  const voteMutation = useMutation({
    mutationFn: anecdoteService.updateAnecdote,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['anecdotes']
      })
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
