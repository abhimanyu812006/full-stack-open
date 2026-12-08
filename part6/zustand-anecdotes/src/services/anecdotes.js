const base = '/api/anecdotes'
const request = async (url, options) => { const response = await fetch(url, options); if (!response.ok) throw new Error('anecdote service unavailable'); return response.json() }
export const getAll = () => request(base)
export const create = (content) => request(base, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content, votes: 0 }) })
export const update = (anecdote) => request(`${base}/${anecdote.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(anecdote) })
export const remove = (id) => request(`${base}/${id}`, { method: 'DELETE' })
