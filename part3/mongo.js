const mongoose = require('mongoose')

// get password from command line
const password = process.argv[2]

const url = `mongodb+srv://anet_db_user:<db_password>@book1.vbd6jin.mongodb.net/?appName=book1`

if (!password) {
  console.log('give password as argument')
  process.exit(1)
}


mongoose.set('strictQuery', false)
mongoose.connect(url)

// schema
const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

// model
const Person = mongoose.model('Person', personSchema)

// 📌 CASE 1: Only password → list all
if (process.argv.length === 3) {
  console.log('phonebook:')

  Person.find({}).then(result => {
    result.forEach(person => {
      console.log(`${person.name} ${person.number}`)
    })
    mongoose.connection.close()
  })
}

// 📌 CASE 2: Add new person
if (process.argv.length === 5) {
  const name = process.argv[3]
  const number = process.argv[4]

  const person = new Person({
    name: name,
    number: number,
  })

  person.save().then(result => {
    console.log(`added ${result.name} number ${result.number} to phonebook`)
    mongoose.connection.close()
  })
}