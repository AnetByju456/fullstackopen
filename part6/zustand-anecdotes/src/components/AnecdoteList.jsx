import { useAnecdotes, useFilter, useAnecdoteActions } from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteList = () => {
    const anecdotes = useAnecdotes()
    const filter = useFilter()
    const { vote, deleteAnecdote } = useAnecdoteActions()
    const { setNotification } = useNotificationActions()
    const filteredAnecdotes = anecdotes
        .filter(anecdote =>
            anecdote.content.toLowerCase().includes(filter.toLowerCase())
        )
        .toSorted((a, b) => b.votes - a.votes)

    return (
        <div>
            {filteredAnecdotes.map(anecdote => (
                <div key={anecdote.id}>
                    <div>{anecdote.content}</div>

                    <div>
                        has {anecdote.votes}

                        <button
                            onClick={() => {
                                vote(anecdote.id)
                                setNotification(
                                    `you voted '${anecdote.content}'`,
                                    5
                                )
                            }}
                        >
                            vote
                        </button>

                        {anecdote.votes === 0 && (
                            <button
                                onClick={() => deleteAnecdote(anecdote.id)}
                            >
                                delete
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default AnecdoteList