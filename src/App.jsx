import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Saludo from './Saludo.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hola React!</h1>
      <p>Soy Romina</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique suscipit alias dicta cum sint mollitia, eum ipsam quia aut nulla omnis, dignissimos ea, reiciendis ipsum repudiandae sunt porro dolores vel.</p>
      <Saludo />
    </>
  )
}

export default App
