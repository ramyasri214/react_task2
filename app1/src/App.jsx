import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <img 
          src="https://i.pinimg.com/736x/2e/cf/06/2ecf067a2069128f44d75d25a32e219e.jpg"
          alt="flower"
        />
        <h1>Welcome to the React Application</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, et voluptates dolore
          veritatis error ipsum eius qui nisi iusto quaerat, rem quasi reprehenderit dolores veniam
          fugiat nesciunt voluptate tempore placeat.
        </p>
      </div>
    </>
  )
}

export default App
