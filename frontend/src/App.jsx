import { useState,useEffect } from 'react'
import axios from 'axios'

function App() {
  const [user, setUser] = useState(null)
useEffect(() => {
   axios.get('/api/data')
    .then(response => setUser(response.data))
    .catch(error => console.error('Error fetching data:', error))

  }, [])
  return (
    <>
      <h1>Welcome to the React Frontend!</h1>
      {user ? (
        <div>
          <h2>User Data:</h2>
          <p>ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Description: {user.description}</p>
        </div>
      ) : (
        <p>Loading user data...</p>
      )}
    </>
  )
}

export default App
