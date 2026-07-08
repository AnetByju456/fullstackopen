import { useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { ALL_BOOKS } from '../queries'

const Books = (props) => {
  const [genreFilter, setGenreFilter] = useState(null)

  const result = useQuery(ALL_BOOKS, {
    variables: { genre: genreFilter }
  })

  const allBooksResult = useQuery(ALL_BOOKS, {
    variables: { genre: null }
  })

  if (!props.show) {
    return null
  }

  if (result.loading || allBooksResult.loading) {
    return <div>loading...</div>
  }

  const books = result.data.allBooks
  const allGenres = [...new Set(allBooksResult.data.allBooks.flatMap(b => b.genres))]

  return (
    <div>
      <h2>books</h2>

      {genreFilter && <p>in genre <strong>{genreFilter}</strong></p>}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        {allGenres.map(genre => (
          <button key={genre} onClick={() => setGenreFilter(genre)}>
            {genre}
          </button>
        ))}
        <button onClick={() => setGenreFilter(null)}>all genres</button>
      </div>
    </div>
  )
}

export default Books