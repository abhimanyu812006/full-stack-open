import Person from './models/person.js'
import { connectToDatabase, disconnectFromDatabase } from './database.js'

const argumentsFromCommandLine = process.argv.slice(3)

const run = async () => {
  await connectToDatabase()

  if (argumentsFromCommandLine.length === 0) {
    const persons = await Person.find({})
    console.log('phonebook:')
    persons.forEach((person) => console.log(`${person.name} ${person.number}`))
    return
  }

  if (argumentsFromCommandLine.length !== 2) {
    throw new Error('usage: node mongo.js <password> [name number]')
  }

  const [name, number] = argumentsFromCommandLine
  const person = await Person.create({ name, number })
  console.log(`added ${person.name} number ${person.number} to phonebook`)
}

run()
  .catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
  .finally(disconnectFromDatabase)
