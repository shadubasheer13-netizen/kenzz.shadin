import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function RegisterPage() {

    const [FormData,setFormData] = useState({
        name:"",
        email:"",
        password:""
    })
    const navigate = useNavigate()
    function handlesubmit(e) {
        e.preventDefault()
        fetch("http://localhost:3001/users",{
            method:"post",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify({...FormData,allow:true})
        }).then(()=>{
           navigate("/") 
        })
        
        
    }
    
    return(
        <div className="flex flex-col items-center justify-center h-screen bg-stone-100">
            <div className="bg-stone-900 p-8 rounded-2xl w-96">
                <h1 className="text-stone-200 font-bold text-3xl mb-7 text-center">REGISTER</h1>
             <form onSubmit={handlesubmit} className="flex flex-col items-center">
               <input className="w-full border border-gray-500 rounded-2xl px-3 py-3 mt-3 bg-stone-300 outline-none focus:border-black" type="text" placeholder="YOUR NAME" value={FormData.name} onChange={(e)=>setFormData({...FormData,name:e.target.value})}/>
               <input className="w-full border border-gray-500 rounded-2xl px-3 py-3 mt-3 bg-stone-300 outline-none focus:border-black" autoComplete="off" type="email" placeholder="YOUR EMAIL" value={FormData.email} onChange={(e)=>setFormData({...FormData,email:e.target.value})}/>
               <input className="w-full border border-gray-500 rounded-2xl px-3 py-3 mt-3 bg-stone-300 outline-none focus:border-black" autoComplete="new-password" type="password" placeholder="YOUR PASSWORD" value={FormData.password} onChange={(e)=>setFormData({...FormData,password:e.target.value})}/>
               <button className="bg-rose-900 w-full rounded-2xl p-4 mt-5 text-stone-200 text-sm">SAVE</button>
             </form>
             <div className="flex gap-4 justify-between p-3 ">
              <span className="text-stone-100">Alraedy have an account..!</span>
              <Link to="/login" className="text-rose-400">Login..</Link>                
             </div>                
            </div>
        </div>

    )
}
export default RegisterPage