import React from 'react'
import { NavLink } from 'react-router-dom'


const Header = () => {
  return (
    <div>
  <header className='bg-dark sticky-top py-2'>
    <div className='container d-flex justify-content-between align-items-center'>
      {/* {logo} */}
      <div>
        <span style={{color:"#e50914",fontWeight:"700",fontSize:"1.5rem"}}>
        Netflix
        </span>
      </div>

      {/* {navigation} */}

      <nav className='d-none d-md-flex'>
        <NavLink to="/" className="text-white me-3 text-decoration-none fw-medium">
        Home
        </NavLink>
        <NavLink to="/contact" className="text-white me-3 text-decoration-none fw-medium">
        Contact
        </NavLink>
        <NavLink to="/blog" className="text-white me-3 text-decoration-none fw-medium">
        Blog
        </NavLink>
        <NavLink to="/new" className="text-white me-3 text-decoration-none fw-medium">
        New & Popular
        </NavLink>
       

      </nav>
      {/* {right button} */}
      <div className='d-flex align-items-center'>
        <button className='btn btn-outline-light text-white fw-bold'>Sign In</button>

      </div>
    </div>

  </header>
    </div>
  )
}

export default Header
