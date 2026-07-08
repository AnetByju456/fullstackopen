import useAnecdotes from './hooks/useAnecdotes'
import Notification from './components/Notification'

const App = () => {
  const {
    anecdotesQuery,
    createAnecdote,
    voteAnecdote
  } = useAnecdotes()

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    createAnecdote(content)
    event.target.reset()
  }

  if (anecdotesQuery.isPending) {
    return <div>loading data...</div>
  }

  if (anecdotesQuery.isError) {
    return (
      <div>
        anecdote service not available due to problems in server
      </div>
    )
  }

  const anecdotes = anecdotesQuery.data

  return (
    <div>
      <h2>Anecdotes</h2>

      <Notification />

      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>

      {anecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes} votes
            <button onClick={() => voteAnecdote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App