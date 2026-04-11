const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static('dist'))

let persons = [
  {
    id: 1,
    name: "Arto Hellas",
    number: "040-123456"
  },
  {
    id: 2,
    name: "Ada Lovelace",
    number: "39-44-5323523"
  }
]

// ✅ GET all
app.get('/api/persons', (request, response) => {
  response.json(persons)
})

// ✅ GET one
app.get('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  const person = persons.find(p => p.id === id)

  if (person) {
    response.json(person)
  } else {
    response.status(404).json({ error: 'person not found' })
  }
})

// ✅ DELETE
app.delete('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  persons = persons.filter(p => p.id !== id)

  response.status(204).end()
})

// ✅ POST (3.9 + 3.10)
app.post('/api/persons', (request, response) => {
  const body = request.body

  // 🔴 3.9 validation
  if (!body.name) {
    return response.status(400).json({
      error: 'name missing'
    })
  }

  if (!body.number) {
    return response.status(400).json({
      error: 'number missing'
    })
  }

  // 🔴 3.10 unique name
  const nameExists = persons.some(p => p.name === body.name)

  if (nameExists) {
    return response.status(400).json({
      error: 'name must be unique'
    })
  }

  const newPerson = {
    id: Math.floor(Math.random() * 10000),
    name: body.name,
    number: body.number
  }

  persons = persons.concat(newPerson)
  response.json(newPerson)
})

// ✅ PUT (update number)
app.put('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  const body = request.body

  const person = persons.find(p => p.id === id)

  if (!person) {
    return response.status(404).json({
      error: 'person not found'
    })
  }

  const updatedPerson = {
    ...person,
    number: body.number
  }

  persons = persons.map(p => p.id !== id ? p : updatedPerson)

  response.json(updatedPerson)
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})