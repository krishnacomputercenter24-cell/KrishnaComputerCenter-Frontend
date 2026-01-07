import { useState } from 'react'
import Header from './Component/Header'
import { Outlet } from 'react-router-dom'
import Footer from './Component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default App
