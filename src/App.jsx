import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductCard from './components/productCard'
function App() {
  return (
    <>
      <ProductCard name="Watch" price={1000} imageUrl="https://www.fastrack.in/watches/men/analog/black-dial-watch-38032pp01j" />
      <ProductCard name="Phone" price={20000} imageUrl="https://www.fastrack.in/watches/men/analog/black-dial-watch-38032pp01j" />
    </>
  )
}

export default App
