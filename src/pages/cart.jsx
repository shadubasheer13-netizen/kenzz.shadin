import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function CartPage() {

  const [cartShow,setCartShow] = useState([])
  const navigate = useNavigate()

  useEffect(()=>{
    const getCart = JSON.parse(localStorage.getItem("addedProducts")) || []
    setCartShow(getCart)
  },[])

  const handleRemove = (id)=>{
    const dlt = cartShow.filter(item=>item.id!==id)
    setCartShow(dlt)
    localStorage.setItem("addedProducts",JSON.stringify(dlt))
  }
  const handleInc = (id) => {
    const inc = cartShow.map(item => {
      if (item.id === id) {
        return {...item,quantity:item.quantity+1}
      } else {
        return {...item}
      }
      
    })
    setCartShow(inc)
    localStorage.setItem("addedProducts",JSON.stringify(inc))
  }
  const handleDec = (id) => {
    const item = cartShow.find(item => item.id === id)
      if (item.quantity===1) {
        return handleRemove(id)
      } else {
        const dec = cartShow.map(item=>{
          if (item.id===id) {
            return {...item,quantity:item.quantity-1}
          } else {
            return item
          }
        })
        setCartShow(dec)
    localStorage.setItem("addedProducts",JSON.stringify(dec))
      }
    
    
  }
  const total = cartShow.reduce((total, item) => { return total+(item.price*item.quantity) }, 0)
  const totalItems = cartShow.reduce((total, item) => { return total+item.quantity }, 0)
  function checkoutbtn() {
    navigate("/checkout")
  }
  return (
    <div className='flex flex-col md:flex-row justify-between gap-8 p-8 bg-stone-100 min-h-screen'>
    <div className='w-full md:w-2/3'>

      {cartShow.length === 0 ?
      <div className='flex flex-col justify-center items-center h-full'>
        <h1 className='text-stone-900 font-bold text-3xl'>ooho...your cart is empty</h1>
        <Link to="/" className='text-rose-900 font-base mt-5 '>LETS GO SHOPPING</Link>
      </div>:
      cartShow.map((item,index)=>(
        <div key={item.id} className='flex flex-col md:flex-row gap-6 p-6 rounded-2xl shadow-md bg-stone-200 mb-6'>
          <div className=''>
           <img src={item.image} alt={item.name} className='w-full h-48 md:w-32 md:h-32 object-cover rounded-2xl' />
          </div>
          <div>
           <h1 className='text-lg font-bold text-stone-900'>{item.name}</h1>
           <h2 className='text-lg font-bold text-rose-900 mt-2'> $ {item.price}</h2>
           
           <hr className='border-stone-600 my-4' />
           <div className='flex justify-between items-center gap-4'>
             <div className='flex gap-2 '>
              <button onClick={()=>handleDec(item.id)} className='bg-stone-300 rounded-2xl px-2 py-1 hover:bg-stone-400'>➖</button>
              <h3 className='font-bold text-lg p-3'>{item.quantity}</h3>
              <button onClick={()=>handleInc(item.id)} className='bg-stone-300 rounded-2xl px-2 py-1 hover:bg-stone-400'>➕</button> 
             </div>
             <div>
              <button onClick={()=>handleRemove(item.id)} className='bg-rose-900 text-stone-100 rounded-2xl text-sm px-3 py-3 text-stone-100 font-semibold hover:bg-rose-700'>🗑️Remove</button>
             </div>
           </div>
           
           
                       
          </div>
        </div>
        
      ))}
      

    </div>
    <div className='w-full md:w-1/3 bg-stone-900 p-8 rounded-2xl h-fit text-stone-100 text-xl font-bold font-sans'>
      <h1 className='text-3xl mb-4 flex justify-center'>Order Summary</h1>
      <hr />
      <h2 className='my-3'>Items : {totalItems}</h2>
      <h2>Total : $ {total}</h2>
      <hr className='border-stone-600 my-4'/>
      <button onClick={checkoutbtn} className='bg-rose-900 text-stone-100  py-2 rounded-full text-sm w-full mt-3'>CheckOut</button>
    </div>
    
    </div>
  )
}

export default CartPage
