import { useAnecdoteStore } from '../store'
export default function Filter() { const filter = useAnecdoteStore((s) => s.filter); const setFilter = useAnecdoteStore((s) => s.actions.setFilter); return <label>filter <input value={filter} onChange={(e) => setFilter(e.target.value)} /></label> }
