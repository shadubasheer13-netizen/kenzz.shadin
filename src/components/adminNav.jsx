import React from 'react'
import { Link,useNavigate } from 'react-router-dom'

function AdminNavbar() {
    const navigate = useNavigate()

    function handleOut() {
    localStorage.removeItem("loggedInUser")
    navigate("/login",{replace:true})
  }
  return (
    <div className="bg-stone-900 text-stone-200 p-1 shadow-2xl">
      <div>
        <h1 className='text-center text-2xl font-bold'>ADMIN PANEL</h1>  
      </div>
      <div className='flex justify-between'>
        <div className='flex gap-10 pl-5  '>
          <Link to="/admin" className='hover:text-yellow-400'>Products</Link>
          <Link to="/AdminUsersPage" className='hover:text-yellow-400'>Users</Link>  
        </div>
        <button onClick={handleOut} className=' bg-rose-900 text-stone-100 px-4 py-2 rounded-full fond-black hover:px-5'> LogOut</button>
      </div>
    </div>
  )
}

export default AdminNavbar
