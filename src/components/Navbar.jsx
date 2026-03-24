import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-4'>

        <NavLink to="/" className="font-bold text-red-600 gradient-text">Home</NavLink>
        <NavLink to="/pastes" className="font-bold text-red-600 gradient-text">All Paste</NavLink>
    </div>
  )
}

export default Navbar