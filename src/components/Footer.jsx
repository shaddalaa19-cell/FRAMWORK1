import { faFacebook } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Footer() {
  return (
    <>
    <footer>
      <div className='custome-padding py-20 grid lg:grid-cols-3 text-white bg-slate-700'>
      <div className='text-center'>
        <h1 className='uppercase font-bold text-xl'>Location</h1>
        <p>2215 john Daniel Drive</p>
        <p className='py-1'>clark MO 65243</p>
      </div>
        <div className='flex flex-col items-center gap-3'>
          <h1 className='text-center text-xl font-bold'>ARING THE WEB</h1>
          <div className='flex gap-3'>
            <div className='w-10 h-10 rounded-full border flex justify-center items-center'>
                <FontAwesomeIcon icon={faFacebook} />
            </div>
            <div className='w-10 h-10 rounded-full border flex justify-center items-center'>
                <FontAwesomeIcon icon={faFacebook} />
            </div>
            <div className='w-10 h-10 rounded-full border flex justify-center items-center'>
                <FontAwesomeIcon icon={faFacebook} />
            </div>
            <div className='w-10 h-10 rounded-full border flex justify-center items-center'>
                <FontAwesomeIcon icon={faFacebook} />
            </div>
          </div>
        </div>
        <div className='text-center'>
          <h1 className='uppercase font-bold text-xl'>ABOUT FREELANCER</h1>
          <p>freelance is a free to use, licensed bootstrap theme created by route</p>
        </div>
      </div>
      <p className='text-center py-6 bg-slate-800 text-white'>
        copyright 2 your website 2021
      </p>
    </footer>
    </>
  )
}
