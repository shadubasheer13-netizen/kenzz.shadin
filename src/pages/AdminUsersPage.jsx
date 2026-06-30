import React, { useEffect,useState } from 'react'
import AdminNavbar from '../components/adminNav'

function AdminUsers() {
    const [users,setUsers] = useState([])
    const [selectedUser,setSelectedUser] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [orderHistory, setOrderHistory] = useState([])

    useEffect(()=>{
      fetch("http://localhost:3001/users")
      .then(res=>res.json())
      .then(data=>setUsers(data))
    },[]) 
    function handleBlock(id,currentAllow) {
      fetch(`http://localhost:3001/users/${id}`,{
        method : "PATCH",
        headers : {"content-type":"application/json"},
        body : JSON.stringify({allow :!currentAllow })
      })
      .then(()=>{
        setUsers(users.map((user)=>user.id === id ? {...user,allow:!currentAllow}:user))
      })
    }
    function handleDel(id) {
    fetch(`http://localhost:3001/users/${id}`,{
      method : "PATCH",
      headers :{"content-type":"application/json"},
      body :JSON.stringify({active:false})
    })
    .then(()=>{
      setUsers(users.filter((u)=>u.id !== id))
    })
  }
    function handleViewOrders(user) {
      setSelectedUser(user)
      setShowModal(true)
      fetch(`http://localhost:3001/orders?ID=${user.id}`)
      .then(res=>res.json())
      .then(data => setOrderHistory(data))
    }
    function handleBack() {
      setShowModal(false)
    }
  return (
    <div className='bg-stone-100 min-h-screen'>
      <div className='bg-stone-900 w-full text-stone-200 p-7 shadow-2xl '>
        <AdminNavbar/>
      </div>
      <div className='flex p-6 gap-3 text-stone-200'>
        <div className='w-full bg-stone-900 p-6 rounded-xl shadow-xl'>
          <table className='w-full border border-stone-200 rounded-xl overflow-hidden'>
            <thead className='border border-stone-200 '>
              <tr className='border border-stone-200 bg-rose-900  text-stone-200'>
                <th className='border border-stone-200 p-3'>ID</th>
                <th className='border border-stone-200 p-3'>NAME</th>
                <th className='border border-stone-200 p-3'>EMAIL</th>
                <th className='border border-stone-200 p-3'>STATUS</th>
                <th className='border border-stone-200 p-3'>block/unblock</th>
              </tr>
            </thead>
            <tbody className='border border-stone-200'>
              {users.map((user,index)=>(
                <tr  className='border border-stone-200 hover:bg-stone-200 hover:text-stone-800'  key={user.id}>
                  <td className='border border-stone-200 p-3 font-extrabold'>{user.id}</td>
                  <td className='border border-stone-200 p-3'>{user.name}</td>
                  <td className='border border-stone-200 p-3'>{user.email}</td>
                  <td className='border border-stone-200 p-3'>{user.allow?"active":"blocked"}</td>
                  <td className='border border-stone-200 p-2 '><button className='bg-red-900 mb-1  rounded-xl p-1 w-1/3 hover:bg-red-600 text-stone-200' onClick={()=>handleBlock(user.id,user.allow)}>{user.allow ?"block":"unblock"}</button>
                  <button className='bg-red-900 mb-1 rounded-xl p-1 w-1/3 hover:bg-red-600  text-stone-200' onClick={()=>handleViewOrders(user)}>view orders</button>
                  <button className='bg-red-900 mb-1 rounded-xl p-1 w-1/3 hover:bg-red-600  text-stone-200' onClick={()=>handleDel(user.id)}>delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <div>
          {showModal && (
            <div>
              <div>
                <h1>{selectedUser.name}</h1>
                <button onClick={handleBack}>Go Back</button>
                {orderHistory.map((order,index)=>(
                  <div key={order.id}>
                    <h1>{order.orderId}</h1>
                    <h1>{order.date}</h1>
                    {order.items.map((item,index)=>(
                      <div key={item.id}>
                        <h1>{item.name}</h1>
                        <h1>{item.price}</h1>
                      </div>
                    ))}
                    <h1>{order.totalprice}</h1>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminUsers
