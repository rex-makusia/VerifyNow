import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState<string>('Loading...')
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await fetch('/api/message')

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`)
        }

        const data: { message: string } = await response.json()

        setMessage(data.message)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Unknown error'
        )
      }
    }

    fetchMessage()
  }, [])

  return (
    <div className="App">
      <h1>React + FastAPI Integration</h1>

      <h2>Backend Response:</h2>

      {error ? (
        <p style={{ color: 'red' }}>Error: {error}</p>
      ) : (
        <p>{message}</p>
      )}
    </div>
  )
}

export default App