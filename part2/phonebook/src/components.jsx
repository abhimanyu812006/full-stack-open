// Modified from upstream to update form labels, the phone input, and status announcements.
export const Notification = ({ message, type }) => {
  return <div role="status" className={message ? `notification ${type}` : undefined}>{message}</div>
}

export const Filter = ({ value, onChange }) => (
  <p className="field">
    <label>Search by name <input type="search" value={value} onChange={onChange} /></label>
  </p>
)

export const PersonForm = ({ name, number, onNameChange, onNumberChange, onSubmit }) => (
  <form onSubmit={onSubmit}>
    <div className="field">
      <label>Name <input value={name} onChange={onNameChange} /></label>
    </div>
    <div className="field">
      <label>Phone number <input type="tel" value={number} onChange={onNumberChange} /></label>
    </div>
    <button type="submit">Save contact</button>
  </form>
)

export const Persons = ({ persons, onDelete }) => (
  <ul className="persons">
    {persons.map((person) => (
      <li key={person.id}>
        <span>{person.name} {person.number}</span>
        <button type="button" aria-label={`Delete ${person.name}`} onClick={() => onDelete(person)}>
          Delete
        </button>
      </li>
    ))}
  </ul>
)
