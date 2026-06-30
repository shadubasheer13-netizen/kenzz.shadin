import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useEffect,useState } from 'react'

function CheckoutPage() {   
    const cartItems = JSON.parse(localStorage.getItem("addedProducts")) || []
    const user = JSON.parse(localStorage.getItem("loggedInUser")) || null
    const navigate = useNavigate()
    const price = cartItems.reduce((total,item)=> {return total + (item.price*item.quantity)},0)
    const [orderPlaced,setOrderPlaced] = useState(false)
    const totalItems = cartItems.reduce((total, item) => { return total+item.quantity }, 0)
   
    function handleOrder() {
        const order = {
            orderId : Date.now(),
            ID :user.id,
            user : user.name,
            items : cartItems,
            date : new Date().toLocaleDateString(),
            totalprice : price
        }
        fetch("http://localhost:3001/orders",{
          method:"POST",
          headers:{"content-type":"application/json"},
          body:JSON.stringify(order)
        })
       localStorage.setItem("addedProducts",JSON.stringify([]))
       setOrderPlaced(true)
       setTimeout(() => navigate("/orders"),2000)
    }

    useEffect(() => {
      if (user === null) {
        navigate("/login")
    }  
    },[])

    
  return (
    <div className=' bg-stone-100 min-h-screen'>
        <h1 className='flex justify-center pt-8 pb-8 text-stone-200 bg-stone-900 font-bold text-3xl text-center mb-7'>checkout page</h1>
      <div className='flex justify-between gap-6 p-8 '>
        <div className='w-2/3'>
         {cartItems.map((item,index)=>(
         <div key={item.id} className='flex gap-6 bg-stone-200 rounded-2xl p-6 mb-4 shadow-xl '>
          <div>
            <img src={item.image} alt={item.name}  className='w-36 h-36 rounded-2xl object-cover'/>
          </div>
          <div>
            <p className='text-lg font-bold text-stone-900 tracking-widest mt-3'>{item.name}</p>
            <p className='text-lg font-bold text-rose-900  mt-2'> $ {item.price}</p>
            <hr className='border-stone-600 my-3'/>
            <p className='text-lg font-bold text-rose-900  mt-2'>{item.quantity}</p>
          </div>
         </div>
         ))}
        </div>
        <div className='w-1/3 bg-stone-900 p-8 rounded-2xl h-fit text-stone-100 text-xl font-bold font-sans'>
          <p className='text-3xl font-bold text-stone-100 flex mb-5 justify-center mt-1'>Checkout Summary</p>
          <hr className='border-stone-600 my-3'/>
          <h2>Items : {totalItems}</h2>
          <h2 >Total : $ {price}</h2>
          <hr className='border-stone-600 my-3'/>
          <button onClick={handleOrder} className='bg-rose-900 text-stone-100  py-2 rounded-full text-sm w-full mt-3'>Place Order</button>
        </div>
        
        
      </div>
      {orderPlaced && <p className='text-stone-200 font-bold text-3xl p-7 text-center fixed top-36  bg-stone-900'>☑️ order placed successfullyyy</p>}
    </div>
  )
}

export default CheckoutPage 
