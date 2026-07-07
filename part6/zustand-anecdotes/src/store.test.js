import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn()
  }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, {
  useAnecdotes,
  useAnecdoteActions
} from './store'

beforeEach(() => {
  useAnecdoteStore.setState({
    anecdotes: [],
    filter: ''
  })

  vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
  it('initialize loads anecdotes from service', async () => {
    const mockAnecdotes = [
      {
        id: '1',
        content: 'Test anecdote',
        votes: 5
      }
    ]

    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initializeAnecdotes()
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())

    expect(anecdotes.current).toEqual(mockAnecdotes)
  })

    it('vote increases the votes of an anecdote', async () => {
    const mockAnecdotes = [
      {
        id: '1',
        content: 'Test anecdote',
        votes: 5
      }
    ]

    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    anecdoteService.update.mockImplementation(async anecdote => anecdote)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initializeAnecdotes()
    })

    await act(async () => {
      await result.current.vote('1')
    })

    const { result: anecdotes } = renderHook(() => useAnecdotes())

    expect(anecdotes.current[0].votes).toBe(6)

    expect(anecdoteService.update).toHaveBeenCalledWith({
      id: '1',
      content: 'Test anecdote',
      votes: 6
    })
  })


})