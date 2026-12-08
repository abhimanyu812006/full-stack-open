// Modified from upstream to update notification timing, contact updates, and empty results.
import { useEffect, useMemo, useState } from 'react'

import { Filter, Notification, PersonForm, Persons } from './components'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState({ message: '', type: '' })

  useEffect(() => {
    personService
      .getAll()
      .then(setPersons)
      .catch(() => showNotification('Unable to load phonebook', 'error'))
  }, [])

  useEffect(() => {
    if (!notification.message) return

    const timeout = window.setTimeout(() => setNotification({ message: '', type: '' }), 3000)
    return () => window.clearTimeout(timeout)
  }, [notification])

  const showNotification = (message, type) => {
    setNotification({ message, type })
  }

  const personsToShow = useMemo(() => {
    const query = filter.trim().toLowerCase()
    return persons.filter((person) => person.name.toLowerCase().includes(query))
  }, [filter, persons])

  const addPerson = (event) => {
    event.preventDefault()
    const name = newName.trim()
    const number = newNumber.trim()

    if (!name || !number) {
      showNotification('Name and number are required', 'error')
      return
    }

    const existing = persons.find((person) => person.name.toLowerCase() === name.toLowerCase())
    const person = { name, number }

    if (existing) {
      if (!window.confirm(`${existing.name} is already added to phonebook, replace the old number?`)) {
        return
      }

      personService
        .update(existing.id, { ...existing, ...person })
        .then((updatedPerson) => {
          setPersons((current) => current.map((item) => (
            item.id === existing.id ? updatedPerson : item
          )))
          setNewName('')
          setNewNumber('')
          showNotification(`Updated ${updatedPerson.name}`, 'success')
        })
        .catch(() => showNotification(`Information for ${existing.name} was already removed`, 'error'))
      return
    }

    personService
      .create(person)
      .then((createdPerson) => {
        setPersons((current) => current.concat(createdPerson))
        setNewName('')
        setNewNumber('')
        showNotification(`Added ${createdPerson.name}`, 'success')
      })
      .catch(() => showNotification('Unable to add person', 'error'))
  }

  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) return

    personService
      .remove(person.id)
      .then(() => {
        setPersons((current) => current.filter((item) => item.id !== person.id))
        showNotification(`Deleted ${person.name}`, 'success')
      })
      .catch(() => showNotification(`Information for ${person.name} was already removed`, 'error'))
  }

  return (
    <main>
      <h1>Phonebook</h1>
      <Notification {...notification} />
      <Filter value={filter} onChange={(event) => setFilter(event.target.value)} />

      <h2>Add a contact</h2>
      <PersonForm
        name={newName}
        number={newNumber}
        onNameChange={(event) => setNewName(event.target.value)}
        onNumberChange={(event) => setNewNumber(event.target.value)}
        onSubmit={addPerson}
      />

      <h2>Contacts</h2>
      {personsToShow.length > 0 ? (
        <Persons persons={personsToShow} onDelete={deletePerson} />
      ) : (
        filter.trim() && <p>No contacts match your search.</p>
      )}
    </main>
  )
}

export default App
