import React from 'react'
import avatars from'../assets/avatars.svg'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Home() {
  return (
    <>
    <div className='flex flex-col gap-5 justify-center items-center bg-teal-500'>

    <div className='w-\[300px]'>
      <img className='w-full'  src={avatars} alt=''/>
    </div>
      <h1 className='uppercase text-white font-bold text-3xl'>start Framework</h1>
      <div className='flex gap-3 items-center'>
        <div className='h-1 w-20 bg-white'></div>
        <FontAwesomeIcon icon={faStar} className='text-white'/>
        <div className='h-1 w-20 bg-white'></div>
      </div>
      <p className='text-white py-5'>Graphic Artist - Web Designer - Illustrator</p>
    </div>
    </>
  )
}
