import { useState } from 'react'
import './App.css'
import ProfileCard from './components/ProfileCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>My Profile Card + State</h1>
      <ProfileCard />
    </>
  )
}

export default App
