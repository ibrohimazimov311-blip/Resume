import React from 'react'
import Logo from '../../../public/Logo.svg'
import './Navbar.css'

function Navbar() {
  return (
    <>
        <nav>
            <div className="logo__img">
              <img src={Logo} alt="" />
            </div>

            <ul>
              <li>About me</li>
              <li>Skills</li>
              <li>Portfolio</li>
              <li><button>Contact me</button></li>
            </ul>
        </nav>
    </>
  )
}

export default Navbar
