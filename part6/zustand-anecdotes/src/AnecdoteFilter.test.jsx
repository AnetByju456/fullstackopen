import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import AnecdoteList from './components/AnecdoteList'
import useAnecdoteStore from './store'

beforeEach(() => {
  useAnecdoteStore.setState({
    anecdotes: [
      {
        id: '1',
        content: 'React is awesome',
        votes: 5
      },
      {
        id: '2',
        content: 'Zustand is simple',
        votes: 3
      },
      {
        id: '3',
        content: 'Redux is powerful',
        votes: 2
      }
    ],
    filter: 'react'
  })
})

describe('AnecdoteList filtering', () => {
  it('renders only anecdotes matching the filter', () => {
    render(<AnecdoteList />)

    expect(screen.getByText('React is awesome')).toBeDefined()

    expect(screen.queryByText('Zustand is simple')).toBeNull()

    expect(screen.queryByText('Redux is powerful')).toBeNull()
  })
})