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