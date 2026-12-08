import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { useAnecdoteStore, useNotificationStore } from './store'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification'
import './style.css'
export default function App() { const initialize = useAnecdoteStore((s) => s.actions.initialize); const notify = useNotificationStore((s) => s.notify); useEffect(() => { initialize().catch((e) => notify(e.message)) }, [initialize, notify]); return <main><h1>Anecdotes</h1><Notification /><Filter /><AnecdoteList /><h2>create new</h2><AnecdoteForm /></main> }
createRoot(document.getElementById('root')).render(<App />)
