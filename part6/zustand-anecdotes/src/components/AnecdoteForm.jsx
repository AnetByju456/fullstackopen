import { useAnecdoteActions } from '../store'
import { useNotificationActions } from '../notificationStore'

const AnecdoteForm = () => {
    const { addAnecdote } = useAnecdoteActions()
    const { setNotification } = useNotificationActions()
    const handleSubmit = (e) => {
        e.preventDefault()
        const content = e.target.anecdote.value
        addAnecdote(content)

        setNotification(
            `you created '${content}'`,
            5
        )
        e.target.reset()
    }

    return (
        <div>
            <h2>create new</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input name="anecdote" />
                </div>
                <button type="submit">create</button>
            </form>
        </div>
    )
}

export default AnecdoteForm