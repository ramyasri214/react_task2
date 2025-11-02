import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Greetings() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Good Morning to all</h1>
        <p>This is app2 </p>
        <ul type='A'>
          <li>apple</li>
          <li>banana</li>
          <li>Grapes</li>
        </ul>
      </div>
      
    </>
  )
}

export default Greetings
