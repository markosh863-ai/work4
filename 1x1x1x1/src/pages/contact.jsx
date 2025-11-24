import React from 'react'
import { Link } from 'react-router-dom'

function contact() {
  return (
    <div>
      <nav>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/"}>Home</Link>
      </nav>
      <h1> Contact page </h1>
    </div>
  )
}

export default contact