import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function OrdersPage() {

    const [myOrders,setMyOrders] = useState([])
    const user = JSON.parse(localStorage.getItem("loggedInUser")) || null
    const navigate = useNavigate()

    
    useEffect(() => {
      if (user === null) {
        navigate("/login")
        return
      }
      fetch(`http://localhost:3001/orders?ID=${user.id}`)
      .then(res => res.json())
      .then(data => setMyOrders(data))
    },[])
  return (
    <div className='bg-stone-100 min-h-screen'>
      <h1 className='flex justify-center w-full pt-8 pb-8 text-stone-200 bg-stone-950 font-bold text-3xl text-center '>MY ORDERS</h1>
      <div className='p-2 md:p-8 mt-4 h-screen'>
      {myOrders.length === 0 ? (
        <p className='text-center text-stone-400 text-2xl mt-20'>you havent oredred anything <hr /> go order</p>
      ):
      myOrders.map((order) => (
        <div key={order.orderId} className='flex flex-col bg-stone-300 mx-2  md:mx-6 rounded-2xl'>
          <div className='bg-stone-700 text-stone-200 p-5 rounded-2xl mb-4'>
            <p className='text-lg font-bold text-stone-200 tracking-widest mt-3'>Order ID : {order.orderId}</p>
            <p className='text-lg font-bold text-stone-200 tracking-widest mt-3'>Date : {order.date}</p>
            <p className='text-lg font-bold text-stone-200 tracking-widest mt-3'>Total : {order.totalprice}</p>
          </div>
          <div>
            {order.items.map((item) => (
                <div key={item.id} className='flex flex-col md:flex-row gap-2  md:gap-16 pb-4'>
                  <div className='w-full p-2'>
                    <img src={item.image} alt={item.name} className='w-full h-48 md:w-80 md:h-80 rounded-2xl object-cover border border-stone-900' /> 
                  </div>
                  <div className='w-full p-3 flex flex-col justify-center'>
                    <p className='text-3xl font-bold text-stone-900 tracking-widest mt-5'>{item.name}</p>
                    <p className='text-md font-bold text-stone-900  mt-3'>{item.description}</p>
                    <p className='text-2xl font-bold text-rose-900 tracking-widest mt-3'>$ {item.price}</p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      ))}
       </div>
    </div>
  )
}

export default OrdersPage
