require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const Person = require('./models/person')

const app = express()

// 🔹 MongoDB
mongoose.set('strictQuery', false)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('connected to MongoDB'))
  .catch(err => console.log('MongoDB error:', err.message))

// 🔹 Middleware
app.use(cors())
app.use(express.json())
app.use(express.static('dist'))

// 🔹 Logger
app.use((req, res, next) => {
  console.log(req.method, req.path, req.body)
  next()
})

// ================= ROUTES =================

// GET all
app.get('/api/persons', (req, res) => {
  Person.find({}).then(persons => res.json(persons))
})

// GET one
app.get('/api/persons/:id', (req, res, next) => {
  Person.findById(req.params.id)
    .then(person => person ? res.json(person) : res.status(404).end())
    .catch(error => next(error))
})

// INFO
app.get('/info', (req, res) => {
  Person.countDocuments({}).then(count => {
    res.send(`
      <p>Phonebook has info for ${count} people</p>
      <p>${new Date()}</p>
    `)
  })
})

// POST
app.post('/api/persons', (req, res, next) => {
  const person = new Person(req.body)

  person.save()
    .then(saved => res.json(saved))
    .catch(error => next(error))
})

// DELETE
app.delete('/api/persons/:id', (req, res, next) => {
  Person.findByIdAndDelete(req.params.id)
    .then(() => res.status(204).end())
    .catch(error => next(error))
})

// UPDATE (IMPORTANT: validators ON)
app.put('/api/persons/:id', (req, res, next) => {
  const { number } = req.body

  Person.findByIdAndUpdate(
    req.params.id,
    { number },
    { new: true, runValidators: true, context: 'query' }
  )
    .then(updated => res.json(updated))
    .catch(error => next(error))
})

// ================= ERROR HANDLER =================

const errorHandler = (error, req, res, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'malformatted id' })
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }

  if (error.name === 'MongoServerError' && error.code === 11000) {
    return res.status(400).json({ error: 'name must be unique' })
  }

  next(error)
}

app.use(errorHandler)

// ================= SERVER =================

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})