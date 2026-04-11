const express = require('express')
const app = express()   // ✅ FIX: create app
const cors = require('cors')
app.use(cors())
const morgan = require('morgan')

// Middleware
app.use(express.json())

// Morgan custom token
morgan.token('body', (req) => {
  return req.method === 'POST' ? JSON.stringify(req.body) : ''
})

// Morgan setup
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

const PORT = 3001

let persons = [
  { id: "1", name: "Arto Hellas", number: "040-123456" },
  { id: "2", name: "Ada Lovelace", number: "39-44-5323523" },
  { id: "3", name: "Dan Abramov", number: "12-43-234345" },
  { id: "4", name: "Mary Poppendieck", number: "39-23-6423122" }
]

// GET all
app.get('/api/persons', (req, res) => {
  res.json(persons)
})

// INFO
app.get('/info', (req, res) => {
  const count = persons.length
  const time = new Date()

  res.send(`
    <p>Phonebook has info for ${count} people</p>
    <p>${time}</p>
  `)
})

// GET by id
app.get('/api/persons/:id', (req, res) => {
  const id = req.params.id
  const person = persons.find(p => p.id === id)

  if (person) {
    res.json(person)
  } else {
    res.status(404).json({ error: 'person not found' })
  }
})

// DELETE
app.delete('/api/persons/:id', (req, res) => {
  const id = req.params.id
  persons = persons.filter(p => p.id !== id)

  res.status(204).end()
})

// POST
app.post('/api/persons', (req, res) => {
  const body = req.body

  if (!body.name || !body.number) {
    return res.status(400).json({
      error: 'name or number missing'
    })
  }

  const nameExists = persons.some(p => p.name === body.name)

  if (nameExists) {
    return res.status(400).json({
      error: 'name must be unique'
    })
  }

  const newPerson = {
    id: Math.floor(Math.random() * 10000).toString(),
    name: body.name,
    number: body.number
  }

  persons.push(newPerson)

  res.json(newPerson)
})

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})