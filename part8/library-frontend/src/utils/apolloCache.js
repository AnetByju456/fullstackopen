import { ALL_BOOKS } from '../queries'

export const addBookToCache = (cache, addedBook) => {
  cache.updateQuery({ query: ALL_BOOKS, variables: { genre: null } }, (data) => {
    if (!data) {
      return { allBooks: [addedBook] }
    }

    const bookExists = data.allBooks.some(book => book.id === addedBook.id)

    if (bookExists) {
      return data
    }

    return {
      allBooks: data.allBooks.concat(addedBook)
    }
  })
}