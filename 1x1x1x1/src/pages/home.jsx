import React from 'react'
import { Link } from 'react-router-dom'

function home() {
  return (
    <div>
        <nav>
          <Link to={"/about"}>About</Link>
          <Link to={"/contact"}>Contact</Link>
          <Link to={"/home"}>Home</Link>
        </nav>
        <h1> Home page </h1>
    </div>
  )
}

export default home