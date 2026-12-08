// Modified from upstream to add reset controls and accessible statistic labels.
import { useState } from 'react'

const Button = ({ onClick, disabled, children }) => (
  <button type="button" onClick={onClick} disabled={disabled}>
    {children}
  </button>
)

const StatisticLine = ({ text, value, suffix = '' }) => (
  <tr>
    <th scope="row">{text}</th>
    <td>
      {value}
      {suffix}
    </td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad

  if (total === 0) {
    return <p>No feedback given</p>
  }

  const average = (good - bad) / total
  const positive = (good / total) * 100

  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={total} />
        <StatisticLine text="average" value={average.toFixed(2)} />
        <StatisticLine text="positive" value={positive.toFixed(1)} suffix=" %" />
      </tbody>
    </table>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const resetFeedback = () => {
    setGood(0)
    setNeutral(0)
    setBad(0)
  }

  return (
    <main>
      <h1>Give feedback</h1>
      <section className="buttons">
        <Button onClick={() => setGood((count) => count + 1)}>good</Button>
        <Button onClick={() => setNeutral((count) => count + 1)}>neutral</Button>
        <Button onClick={() => setBad((count) => count + 1)}>bad</Button>
      </section>

      <h2>Statistics</h2>
      <Statistics good={good} neutral={neutral} bad={bad} />
      <p>
        <Button onClick={resetFeedback} disabled={good + neutral + bad === 0}>
          Reset feedback
        </Button>
      </p>
    </main>
  )
}

export default App
