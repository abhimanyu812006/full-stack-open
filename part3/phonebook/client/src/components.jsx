export const Notification = ({ message, type }) => message && <div className={`notification ${type}`}>{message}</div>

export const Filter = ({ value, onChange }) => (
  <div className="field">filter shown with <input value={value} onChange={onChange} /></div>
)

export const PersonForm = ({ name, number, onNameChange, onNumberChange, onSubmit }) => (
  <form onSubmit={onSubmit}>
    <div className="field">name: <input value={name} onChange={onNameChange} /></div>
    <div className="field">number: <input value={number} onChange={onNumberChange} /></div>
    <button type="submit">add</button>
  </form>
)

export const Persons = ({ persons, onDelete }) => (
  <ul className="persons">
    {persons.map((person) => (
      <li key={person.id}>
        <span>{person.name} {person.number}</span>
        <button type="button" onClick={() => onDelete(person)}>delete</button>
      </li>
    ))}
  </ul>
)
