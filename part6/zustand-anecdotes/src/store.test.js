import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useAnecdoteStore } from './store'
import { selectAnecdotes } from './components/AnecdoteList'
import * as service from './services/anecdotes'
vi.mock('./services/anecdotes')
const anecdotes = [{ id: '1', content: 'first', votes: 1 }, { id: '2', content: 'second', votes: 4 }]
beforeEach(() => { useAnecdoteStore.setState({ anecdotes: [], filter: '' }); vi.clearAllMocks() })
describe('anecdote store', () => {
  it('initializes with backend anecdotes', async () => { service.getAll.mockResolvedValue(anecdotes); await useAnecdoteStore.getState().actions.initialize(); expect(useAnecdoteStore.getState().anecdotes).toEqual(anecdotes) })
  it('votes for an anecdote', async () => { useAnecdoteStore.setState({ anecdotes }); service.update.mockResolvedValue({ ...anecdotes[0], votes: 2 }); await useAnecdoteStore.getState().actions.vote('1'); expect(useAnecdoteStore.getState().anecdotes[0].votes).toBe(2) })
  it('sorts anecdotes by votes and filters them', () => { expect(selectAnecdotes(anecdotes, 'sec')).toEqual([anecdotes[1]]) ; expect(selectAnecdotes(anecdotes, '')[0]).toBe(anecdotes[1]) })
})
