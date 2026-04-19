import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex justify-center  gap-x-10'>
    <NavLink className={(e)=> e.isActive ? "text-red-300": ""} to="/">Home</NavLink>
    <NavLink className={(e)=> e.isActive ? "text-red-300": ""} to="/recipes">Recipes</NavLink>
    <NavLink className={(e)=> e.isActive ? "text-red-300": ""} to="/about">About</NavLink>
    <NavLink className={(e)=> e.isActive ? "text-red-300": ""} to="/create">Create</NavLink>
    <NavLink className={(e)=> e.isActive ? "text-red-300": ""} to="/favorite">Favorite</NavLink>
    
    </div>
    
    
  )
}

export default Nav