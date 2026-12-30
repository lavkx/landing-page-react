import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { NewCourses } from './components/NewCourses'

function App() {

  return (
    <>
      <div>
        <Navbar />
        <Hero />
        <NewCourses />
      </div>
    </>
  )
}

export default App














/* // import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { NewCourses } from './components/NewCourses'
import { ExistingCourses } from './components/ExistingCourses'
import { Button } from './components/Button'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div>
        
        <Navbar />
        <Hero />
        <NewCourses />
        <ExistingCourses />
      </div>
    </>
  )
}

export default App

*/