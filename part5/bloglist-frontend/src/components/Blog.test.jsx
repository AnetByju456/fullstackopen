import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

test('renders title and author, but not url or likes by default', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Matti Luukkainen',
    url: 'https://reactjs.org/',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen' }
  }

  render(<Blog blog={blog} user={{ username: 'mluukkai' }} />)

  screen.getByText('Component testing is done with react-testing-library', { exact: false })
  screen.getByText('Matti Luukkainen', { exact: false })

  const url = screen.queryByText(blog.url)
  expect(url).toBeNull()

  const likes = screen.queryByText('likes', { exact: false })
  expect(likes).toBeNull()
})


test('url and likes are shown when the view button is clicked', async () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Matti Luukkainen',
    url: 'https://reactjs.org/',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen' }
  }

  render(<Blog blog={blog} user={{ username: 'mluukkai' }} />)

  const user = userEvent.setup()
  const button = screen.getByText('view')
  await user.click(button)

  screen.getByText(blog.url)
  screen.getByText('likes 5', { exact: false })
})

test('clicking the like button twice calls event handler twice', async () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Matti Luukkainen',
    url: 'https://reactjs.org/',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen' }
  }

  const mockHandler = vi.fn()

  render(<Blog blog={blog} user={{ username: 'mluukkai' }} handleLike={mockHandler} />)

  const user = userEvent.setup()

  const viewButton = screen.getByText('view')
  await user.click(viewButton)

  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})