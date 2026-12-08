import { useEffect, useMemo, useState } from 'react'

import { Filter, Notification, PersonForm, Persons } from './components'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState({ message: '', type: '' })

  const showNotification = (message, type) => {
    setNotification({ message, type })
    window.setTimeout(() => setNotification({ message: '', type: '' }), 3000)
  }

  useEffect(() => {
    personService.getAll().then(setPersons).catch(() => showNotification('Unable to load phonebook', 'error'))
  }, [])

  const personsToShow = useMemo(() => {
    const query = filter.trim().toLowerCase()
    return persons.filter((person) => person.name.toLowerCase().includes(query))
  }, [filter, persons])

  const addPerson = (event) => {
    event.preventDefault()
    const name = newName.trim()
    const number = newNumber.trim()
    if (!name || !number) return showNotification('Name and number are required', 'error')

    const existing = persons.find((person) => person.name.toLowerCase() === name.toLowerCase())
    const person = { name, number }

    if (existing) {
      if (!window.confirm(`${existing.name} is already added to phonebook, replace the old number?`)) return
      return personService.update(existing.id, { ...existing, ...person })
        .then((updated) => {
          setPersons(persons.map((item) => item.id === existing.id ? updated : item))
          setNewName(''); setNewNumber(''); showNotification(`Updated ${updated.name}`, 'success')
        })
        .catch((error) => showNotification(error.response?.data?.error ?? 'Update failed', 'error'))
    }

    return personService.create(person)
      .then((created) => {
        setPersons(persons.concat(created)); setNewName(''); setNewNumber(''); showNotification(`Added ${created.name}`, 'success')
      })
      .catch((error) => showNotification(error.response?.data?.error ?? 'Unable to add person', 'error'))
  }

  const deletePerson = (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) return
    personService.remove(person.id)
      .then(() => { setPersons(persons.filter((item) => item.id !== person.id)); showNotification(`Deleted ${person.name}`, 'success') })
      .catch((error) => showNotification(error.response?.data?.error ?? 'Delete failed', 'error'))
  }

  return (
    <main>
      <h1>Phonebook</h1>
      <Notification {...notification} />
      <Filter value={filter} onChange={(event) => setFilter(event.target.value)} />
      <h2>Add a new</h2>
      <PersonForm name={newName} number={newNumber} onNameChange={(event) => setNewName(event.target.value)} onNumberChange={(event) => setNewNumber(event.target.value)} onSubmit={addPerson} />
      <h2>Numbers</h2>
      <Persons persons={personsToShow} onDelete={deletePerson} />
    </main>
  )
}

export default App
