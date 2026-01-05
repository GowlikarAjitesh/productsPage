import { useState } from 'react'
import './App.css'
import VisitingCard from './components/visitingCard/VisitingCard'
import Products from './components/products/Products'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <VisitingCard/> */}
      <Products/>
    </>
  )
}

export default App
