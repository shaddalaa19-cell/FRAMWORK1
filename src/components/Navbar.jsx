import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    const [isOpen , setIsOpen] = useState(false)
  return (
    <div className='py-10 px-8 md:px-16 lg:px-24 bg-slate-800 '>
   <div className='flex justify-between items-center'>
    <Link className='text-3xl text-white font-bold uppercase' to="/">start framwork</Link>
    <FontAwesomeIcon icon={faBars} className='md:opacity-0 text-white text-2xl' onClick={()=>setIsOpen((prev)=>!prev)}/>
    <ul className='hidden md:flex gap-10 text-white'>
        <li><NavLink to="/about" className='text-sm font-bold uppercase'>About</NavLink></li>
        <li><NavLink to="/Portfolio"className='text-sm font-bold uppercase'>Portfolio</NavLink></li>
        <li><NavLink to="/Contact"className='text-sm font-bold uppercase'>Contact</NavLink></li>
    </ul>
   </div>
        {isOpen && <ul className='flex flex-col gap-3 text-white pt-5 '>
        <li><NavLink to="/about" className=' text-sm font-bold uppercase'>About</NavLink></li>
        <li><NavLink to="/Portfolio"className='text-sm font-bold uppercase'>Portfolio</NavLink></li>
        <li><NavLink to="/Contact"className='text-sm font-bold uppercase'>Contact</NavLink></li>
    </ul>}
    </div>
  )
}
