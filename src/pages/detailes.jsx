import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function DetailesPage() {

    const {id} = useParams()
    const [box,setBox] = useState(null)
    const [quantity,setQuantity] = useState(1)
    const teleport = useNavigate()

    useEffect(()=>{
        fetch(`http://localhost:3001/products/${id}`)
        .then(res=>res.json())
        .then(data=>setBox(data))
        
    },[id])
    if (!box) {
            return "loading..................."
        }
        function handleCart() {
            const yes = JSON.parse(localStorage.getItem("loggedInUser"))
            if (!yes) {
                teleport(`/login`)
            } else{
                const old = JSON.parse(localStorage.getItem("addedProducts")) || []
                const allReady = old.find(item=>item.id===box.id)
                if (allReady) {
                    alert("allready added💀")
                    return
                }else{
                    const newCart =[...old,{...box,quantity:1}]
                    localStorage.setItem("addedProducts",JSON.stringify(newCart))
                    teleport(`/cart`)
                }

            }

        }


  return (
    <div className='flex flex-col md:flex-row gap-10 p-4 md:p-16 bg-stone-100 min-h-screen items-start'>
        <div className='w-full  md:w-1/2 '>
           <img src={box.image} alt={box.name} className='rounded-2xl w-full md:h-[500px] object-cover'/> 
        </div>
        <div className='w-full md:w-1/2  '>
            <h1 className='text-sm tracking-widest text-stone-400 uppercase'>{box.category}</h1>
            <h2 className='text-3xl font-bold text-stone-900 mt-2'>{box.name}</h2>
            <h3 className='text-2xl font-bold text-rose-900 mt-2 font-mono'> $ {box.price}</h3>
            <h4 className='text-base tracking-widest text-stone-400 mt-2 uppercase'>{box.gender}</h4>
            <p className='text-stone-600 mt-4 leading-relaxed'>{box.description}</p>
            <hr className='border-stone-600 my-4'/>
            <div className='flex justify-between items-center '>
             <div className='flex gap-3'>
               <button onClick={()=>setQuantity(prev=>prev>1?prev-1:1)} className='bg-stone-300 rounded-2xl px-3 py-2 hover:bg-stone-400'>➖</button>
               <h3  className='font-bold text-lg p-3'>{quantity}</h3>
               <button onClick={()=>setQuantity(prev=>prev+1)} className='bg-stone-300 rounded-2xl px-3 py-2 hover:bg-stone-400'>➕</button>
             </div>
             <div className='w-full'>
               <button onClick={handleCart} className='bg-rose-900 ml-4 text-stone-100 rounded-2xl text-sm px-3 py-3 text-stone-100 font-semibold hover:bg-rose-700 w-full'>ADD TO CART</button> 
             </div>
            </div> 
        </div>
    </div>
  )
}

export default DetailesPage
