import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import Contact from './pages/contact'
import About from './pages/About'

function App() {
  return (
    <>
<BrowserRouter>
<Routes>
  <Route path='/' element={<Home />}/>
  <Route path='/about' element={<About />}/>
  <Route path='/contact' element={<Contact />}/>
</Routes>
</BrowserRouter>
    </>
  )
}

export default App