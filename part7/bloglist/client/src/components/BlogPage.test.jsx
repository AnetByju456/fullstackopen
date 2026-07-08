import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogPage from './BlogPage'

const blog = {
  id: '1',
  title: 'Component testing is done with react-testing-library',
  author: 'Matti Luukkainen',
  url: 'https://reactjs.org/',
  likes: 5,
  user: { username: 'mluukkai', name: 'Matti Luukkainen' }
}

test('unauthenticated user sees blog info and likes, but no buttons', () => {
  render(<BlogPage blog={blog} user={null} />)

  screen.getByText('Component testing is done with react-testing-library', {
    exact: false
  })
  screen.getByText('likes 5', { exact: false })

  expect(screen.queryByText('like')).toBeNull()
  expect(screen.queryByText('remove')).toBeNull()
})

test('logged-in non-owner sees only the like button', () => {
  const mockHandleLike = vi.fn()
  const nonOwner = { username: 'someoneelse', name: 'Someone Else' }

  render(<BlogPage blog={blog} user={nonOwner} handleLike={mockHandleLike} />)

  screen.getByText('like')
  expect(screen.queryByText('remove')).toBeNull()
})

test('blog owner sees both like and delete buttons', () => {
  const mockHandleLike = vi.fn()
  const mockHandleDelete = vi.fn()
  const owner = { username: 'mluukkai', name: 'Matti Luukkainen' }

  render(
    <BlogPage
      blog={blog}
      user={owner}
      handleLike={mockHandleLike}
      handleDelete={mockHandleDelete}
    />
  )

  screen.getByText('like')
  screen.getByText('remove')
})

test('clicking like calls the handler', async () => {
  const mockHandleLike = vi.fn()
  const owner = { username: 'mluukkai', name: 'Matti Luukkainen' }

  render(
    <BlogPage
      blog={blog}
      user={owner}
      handleLike={mockHandleLike}
      handleDelete={vi.fn()}
    />
  )

  const user = userEvent.setup()
  await user.click(screen.getByText('like'))

  expect(mockHandleLike.mock.calls).toHaveLength(1)
})
