import React,{useState}from 'react'
import { useNavigate } from 'react-router-dom'


function Navbar() {

  const user = localStorage.getItem("loggedInUser")
  const pookam = useNavigate()
  const [openMenu,setOpenMenu] = useState(false)

  function handleOut() {
    localStorage.removeItem("loggedInUser")
    pookam("/login",{replace:true})
  }
  return (
    <nav className='flex flex-col md:flex-row bg-stone-900 text-stone-100 px-8 py-4 fixed w-full shadow-2xl z-50'>
        <div className='flex w-full justify-between items-center'>
         <h1 className='text-2xl font-bold tracking-widest'>KENZZ.</h1> 
         <button className='block md:hidden hover:text-stone-400 text-xl'
          onClick={()=>setOpenMenu(!openMenu)}>{openMenu?"X":"☰"}</button> 
        </div>
        {openMenu && (
          <div className='flex flex-col gap-3 mt-3 md:hidden'>
           <button className='hover:text-stone-400 text-sm text-left'>MEN</button>
           <button className='hover:text-stone-400 text-sm text-left'>WOMEN</button>
           {user ?(
          <>
           <button onClick={()=>pookam("/cart")} className='bg-rose-900 text-stone-100 px-4 py-2 rounded-xl text-sm'>🛒 CART</button>
           <button onClick={()=>pookam("/profile")} className='bg-rose-900 text-stone-100 px-4 py-2 rounded-xl text-sm'>👲 PROFILE</button>
           <button className='border border-stone-100 text-stone-100 px-4 py-2 rounded-full text-sm hover:scale-105 duration-300 cursor-pointer' onClick={handleOut}>LOGOUT</button>
          </>  
        ):(
          <>
           <button onClick={()=>pookam("/login")} className='hover:text-stone-400 text-sm'>LOGIN</button>
           <button onClick={()=>pookam("/register")}className='bg-rose-900 text-stone-100 px-4 py-2 rounded-full text-sm'>REGISTER</button>
          </>
        )}
       </div>
        )}
      <div className='hidden md:flex gap-28'>
       <div className='flex gap-6'>
        <button className='hover:text-stone-400 text-sm'>MEN</button>
        <button className='hover:text-stone-400 text-sm'>WOMEN</button>
       </div>
       <div className='flex gap-4 items-center'>
        {user ?(
          <>
           <button onClick={()=>pookam("/cart")} className='bg-rose-900 text-stone-100 px-4 md:px-6 py-1 rounded-full text-sm'>🛒 CART</button>
           <button onClick={()=>pookam("/profile")} className='bg-rose-900 text-stone-100 px-4 py-1 rounded-full text-sm'>👲 PROFILE</button>
           <button className='border border-stone-100 text-stone-100 px-4 py-2 rounded-full text-sm hover:bg-stone-100 hover:scale-110 duration-300 cursor-pointer bg-stone-200 text-stone-900' onClick={handleOut}>LOGOUT</button>
          </>  
        ):(
          <>
           <button onClick={()=>pookam("/login")} className='hover:text-stone-400 text-sm'>LOGIN</button>
           <button onClick={()=>pookam("/register")}className='bg-rose-900 text-stone-100 px-4 py-2 rounded-full text-sm'>REGISTER</button>
          </>
        )}
        
       </div>
      </div>
    </nav>
  )
}

export default Navbar
