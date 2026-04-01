import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Contact() {
  return (
    <>
       <div className='flex flex-col gap-5 justify-center items-center py-10'>
          <h1 className='uppercase text-slate-800 font-bold text-5xl'>conatct section</h1>
        <div className='flex gap-3 items-center'>
          <div className='h-1 w-20 bg-slate-800'></div>
          <FontAwesomeIcon icon={faStar} className='text-slate-800' />
          <div className='h-1 w-20 bg-slate-800'></div>
        </div>
      </div>
    </>
  )
}
