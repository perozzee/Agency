import React, { useState } from 'react'
import NavBar from './Components/NavBar'
import Hero from './Components/Hero'


const App = () => {

  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
  
  return (
    <div className='dark:bg-black relative'>
      <NavBar theme={theme} setTheme={setTheme} />
      <Hero/>
    </div>
  ) 
}

export default App
