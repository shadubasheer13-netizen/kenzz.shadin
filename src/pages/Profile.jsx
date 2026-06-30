import React,{useState,useEffect} from 'react'
import { replace, useNavigate } from 'react-router-dom'

function ProfilePage() {

    const [user,setUser] = useState(null)
    const [orders,setOrders] = useState([])
    const navigate = useNavigate()

    const totalOrders = orders.length
    const totalPrice = orders.reduce((total,o)=>{
      const orderTotal = o.items.reduce((sum,item)=>sum+Number(item.price),0)
      return total + orderTotal
    },0)

    useEffect(()=>{
        const loggedIn = JSON.parse(localStorage.getItem("loggedInUser"))
        setUser(loggedIn)
        fetch(`http://localhost:3001/orders?ID=${loggedIn.id}`)
        .then(res => res.json())
        .then(data => setOrders(data))
    },[])

    function handleOut() {
    localStorage.removeItem("loggedInUser")
    navigate("/login",{replace:true})
  }
  return (
    <div className='bg-stone-100 min-h-screen '>
      <div className='bg-stone-900 text-stone-200 p-2 md:py-4 flex '>
        {user &&
        <div className='flex flex-row justify-center '>
          <div className=' bg-stone-300 w-20 h-20 rounded-full text-center py-5 scale-75 text-stone-900 font-extrabold text-4xl'>
            {user.name[0].toUpperCase()}
          </div >
          <div>
           <h1 className='text-center font-bold tracking-widest text-2xl'>{user.name}</h1>
           <p className='text-center font-bold font-serif'>{user.email}</p> 
           <p className='text-center text-rose-900 font-extrabold font-serif'>{totalOrders}</p>
          </div>
        </div> 
        }
      </div>
      <div className='bg-stone-900 text-stone-200 m-3 rounded-xl'>
        <div className='p-3 pl-8'>
            {orders.map((item,index)=>(
                <div key={item.id}>
                    <p className=' font-bold '>Order ID : {item.orderId}</p>
                    <p className=' font-bold '>Date : {item.date}</p>
                    <hr className='border-stone-600 my-4'/>
                </div>
            ))}
            <p className=' font-bold text-rose-900'><span className='font-bold text-stone-200'>Total Price : $ </span>{totalPrice}</p>
        </div>
      </div>
      <div className='flex justify-center   '>
        <button className='rounded-xl bg-rose-900 mb-3 p-4 hover:scale-110 duration-300 cursor-pointer '
        onClick={handleOut}>LOGOUT</button>
      </div>
    </div>
  )
}

export default ProfilePage
