const logger = require('./logger')
const jwt = require('jsonwebtoken')
const User = require('../models/user')

const requestLogger = (request, response, next) => {
  logger.info('Method:', request.method)
  logger.info('Path:', request.path)
  logger.info('Body:', request.body)
  logger.info('---')
  next()
}

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}



const userExtractor = async (req, res, next) => {
  const decodedToken = jwt.verify(req.token, process.env.SECRET)

  if (!decodedToken.id) {
    return res.status(401).json({ error: 'token invalid' })
  }

  req.user = await User.findById(decodedToken.id)
  next()
}

module.exports = { tokenExtractor, userExtractor }

const tokenExtractor = (req, res, next) => {
  const auth = req.get('authorization')
  if (auth && auth.startsWith('Bearer ')) {
    req.token = auth.replace('Bearer ', '')
  } else {
    req.token = null
  }
  next()
}

module.exports = { tokenExtractor }

if (error.name === 'MongoServerError' && error.message.includes('E11000 duplicate key error')) {
  return res.status(400).json({
    error: 'username must be unique'
  })
}

module.exports = {
  requestLogger,
  unknownEndpoint
}