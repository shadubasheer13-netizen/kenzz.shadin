import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className='flex flex-col items-center bg-stone-900 text-stone-100 px-8 py-8 gap-2'>
        <h1 className='text-2xl font-bold tracking-widest'>KENZZ.</h1>
        <div className='flex gap-7'>
            <Link to="/" className='hover:text-stone-400 text-md'>HOME</Link>
            <Link to="/login" className='hover:text-stone-400 text-base'>LOGIN</Link>
        </div>
        <p className='font-semibold'>© 2026 KENZZ. All rights reserved</p>
    </footer>
  )
}

export default Footer
