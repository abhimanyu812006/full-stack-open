import React from 'react'
import { createRoot } from 'react-dom/client'
import { create } from 'zustand'
import './style.css'

export const useFeedbackStore = create((set) => ({
  good: 0, neutral: 0, bad: 0,
  increase: (key) => set((state) => ({ [key]: state[key] + 1 })),
}))

const Statistics = () => {
  const { good, neutral, bad } = useFeedbackStore()
  const all = good + neutral + bad
  if (!all) return <p>No feedback given</p>
  const average = (good - bad) / all
  const positive = (good / all) * 100
  return <table><tbody>
    <tr><td>good</td><td>{good}</td></tr><tr><td>neutral</td><td>{neutral}</td></tr>
    <tr><td>bad</td><td>{bad}</td></tr><tr><td>all</td><td>{all}</td></tr>
    <tr><td>average</td><td>{average}</td></tr><tr><td>positive</td><td>{positive} %</td></tr>
  </tbody></table>
}

const App = () => {
  const increase = useFeedbackStore((state) => state.increase)
  return <main><h1>Unicafe</h1><div className="buttons">
    <button onClick={() => increase('good')}>good</button><button onClick={() => increase('neutral')}>neutral</button><button onClick={() => increase('bad')}>bad</button>
  </div><h2>Statistics</h2><Statistics /></main>
}
createRoot(document.getElementById('root')).render(<App />)
