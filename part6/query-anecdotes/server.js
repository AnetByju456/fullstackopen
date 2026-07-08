import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = 3001
const DB_PATH = path.join(__dirname, 'db.json')

const readDb = () => JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
const writeDb = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))

const generateId = () => Math.random().toString(36).slice(2, 12)

const setCors = (response) => {
  response.setHeader('Access-Control-Allow-Origin', '*')
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

const server = http.createServer((request, response) => {
  setCors(response)

  if (request.method === 'OPTIONS') {
    response.writeHead(204)
    response.end()
    return
  }

  const url = request.url

  if (url === '/anecdotes' && request.method === 'GET') {
    const db = readDb()
    response.writeHead(200, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(db.anecdotes))
    return
  }

  if (url === '/anecdotes' && request.method === 'POST') {
    let body = ''
    request.on('data', chunk => { body += chunk })
    request.on('end', () => {
      const { content } = JSON.parse(body)

      if (!content || content.length < 5) {
        response.writeHead(400, { 'Content-Type': 'application/json' })
        response.end(JSON.stringify({ error: 'content must be at least 5 characters long' }))
        return
      }

      const db = readDb()
      const newAnecdote = { content, id: generateId(), votes: 0 }
      db.anecdotes.push(newAnecdote)
      writeDb(db)

      response.writeHead(201, { 'Content-Type': 'application/json' })
      response.end(JSON.stringify(newAnecdote))
    })
    return
  }

  const putMatch = url.match(/^\/anecdotes\/(.+)$/)
  if (putMatch && request.method === 'PUT') {
    let body = ''
    request.on('data', chunk => { body += chunk })
    request.on('end', () => {
      const id = putMatch[1]
      const updatedAnecdote = JSON.parse(body)

      const db = readDb()
      const index = db.anecdotes.findIndex(a => a.id === id)

      if (index === -1) {
        response.writeHead(404, { 'Content-Type': 'application/json' })
        response.end(JSON.stringify({ error: 'anecdote not found' }))
        return
      }

      db.anecdotes[index] = updatedAnecdote
      writeDb(db)

      response.writeHead(200, { 'Content-Type': 'application/json' })
      response.end(JSON.stringify(updatedAnecdote))
    })
    return
  }

  response.writeHead(404, { 'Content-Type': 'application/json' })
  response.end(JSON.stringify({ error: 'not found' }))
})

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})