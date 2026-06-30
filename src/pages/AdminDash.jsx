import React from 'react'
import { useState,useEffect } from 'react'

function AdminDashPage() {

    const [products,setProducts] = useState([])
    const [users,setUsers] = useState([])
    const [orders,setOrders] = useState([])

    const totalProducts = products.length
    const activeProducts = products.filter(product => product.active === true).length
    const totalUsers = users.length
    const blockedUsers = users.filter(user => user.allow === false).length
    const totalOrders = orders.length

    useEffect(() => {
        fetch("http://localhost:3001/products")
        .then(res => res.json())
        .then(data => setProducts(data))
        fetch("http://localhost:3001/users")
        .then(res => res.json())
        .then(data => setUsers(data))
        fetch("http://localhost:3001/orders")
        .then(res => res.json())
        .then(data => setOrders(data))
    },[])
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 m-3'>
      <div className='bg-stone-200 p-4  rounded-xl shadow-md hover:hover:scale-105 duration-300 cursor-pointer'>
        <h1 className='text-xl text-center font-bold text-stone-900'>TOTAL PRODUCTS</h1>
        <hr className='border-stone-600 my-2 mx-6'/>
        <p className='text-xl text-center font-extrabold text-rose-900 '>{totalProducts}</p>
      </div>
      <div className='bg-stone-200 p-4  rounded-xl shadow-md hover:scale-105 duration-300 cursor-pointer'>
        <h1 className='text-xl text-center font-bold text-stone-900'>ACTIVE PRODUCTS</h1>
        <hr className='border-stone-600 my-2 mx-6'/>
        <p className='text-xl text-center font-extrabold text-rose-900 '>{activeProducts}</p>
      </div>
      <div className='bg-stone-200 p-4  rounded-xl shadow-md hover:scale-105 duration-300 cursor-pointer'>
        <h1 className='text-xl text-center font-bold text-stone-900'>TOTAL USERS</h1>
        <hr className='border-stone-600 my-2 mx-6'/>
        <p className='text-xl text-center font-extrabold text-rose-900 '>{totalUsers}</p>
      </div>
      <div className='bg-stone-200 p-4  rounded-xl shadow-md hover:scale-105 duration-300 cursor-pointer'>
        <h1 className='text-xl text-center font-bold text-stone-900'>BLOCKED USERS</h1>
        <hr className='border-stone-600 my-2 mx-6'/>
        <p className='text-xl text-center font-extrabold text-rose-900 '>{blockedUsers}</p>
      </div>
      <div className='bg-stone-200 p-4  rounded-xl shadow-md hover:scale-105 duration-300 cursor-pointer'>
        <h1 className='text-xl text-center font-bold text-stone-900'>TOTAL ORDERS</h1>
        <hr className='border-stone-600 my-2 mx-6'/>
        <p className='text-xl text-center font-extrabold text-rose-900 '>{totalOrders}</p>
      </div>
    </div>
  )
}

export default AdminDashPage
