import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import AnecdoteList from './components/AnecdoteList'
import useAnecdoteStore from './store'

beforeEach(() => {
  useAnecdoteStore.setState({
    anecdotes: [
      {
        id: '1',
        content: 'least votes',
        votes: 1
      },
      {
        id: '2',
        content: 'most votes',
        votes: 10
      },
      {
        id: '3',
        content: 'middle votes',
        votes: 5
      }
    ],
    filter: ''
  })
})

describe('AnecdoteList', () => {
  it('renders anecdotes sorted by votes', () => {
    const { container } = render(<AnecdoteList />)

    const text = container.textContent

    const first = text.indexOf('most votes')
    const second = text.indexOf('middle votes')
    const third = text.indexOf('least votes')

    expect(first).toBeLessThan(second)
    expect(second).toBeLessThan(third)
  })
})