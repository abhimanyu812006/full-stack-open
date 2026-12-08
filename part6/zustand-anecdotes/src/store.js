import { create } from 'zustand'
import * as service from './services/anecdotes'

export const useAnecdoteStore = create((set) => ({
  anecdotes: [], filter: '',
  actions: {
    initialize: async () => set({ anecdotes: await service.getAll() }),
    add: async (content) => { const anecdote = await service.create(content); set((s) => ({ anecdotes: s.anecdotes.concat(anecdote) })); return anecdote },
    vote: async (id) => { const current = useAnecdoteStore.getState().anecdotes.find((a) => a.id === id); const updated = await service.update({ ...current, votes: current.votes + 1 }); set((s) => ({ anecdotes: s.anecdotes.map((a) => a.id === id ? updated : a) })); return updated },
    remove: async (id) => { await service.remove(id); set((s) => ({ anecdotes: s.anecdotes.filter((a) => a.id !== id) })) },
    setFilter: (filter) => set({ filter }),
  },
}))

export const useNotificationStore = create((set) => ({ message: '', timeout: null, notify: (message) => { set((s) => { if (s.timeout) clearTimeout(s.timeout); return { message, timeout: setTimeout(() => set({ message: '' }), 5000) } }) } }))
