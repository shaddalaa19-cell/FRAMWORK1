import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function About() {
  return (
    <>

      <div className='flex flex-col gap-5 justify-center items-center bg-teal-500 py-30'>
        <h1 className='uppercase text-white font-bold text-4xl'>about component</h1>
        <div className='flex gap-3 items-center'>
          <div className='h-1 w-20 bg-white'></div>
          <FontAwesomeIcon icon={faStar} className='text-white' />
          <div className='h-1 w-20 bg-white'></div>
        </div>
        <div className='text-white grid md:grid-cols-2 gap-8 md:px-8 lg:px-16 py-5'>
          <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
      </div>

    </>
  )
}
