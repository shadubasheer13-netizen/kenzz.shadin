import { Navigate, useNavigate } from "react-router-dom";
import React, { useState }  from "react";
import { Link } from "react-router-dom";


function LoginPage() {
    const [Login,setLogin] = useState({
        email:"",
        password:""
    })
    const povuka = useNavigate()
    function handlesubmit(e) {
        e.preventDefault()
        fetch("http://localhost:3001/users")
        .then(res=>res.json())
        .then(users=>{
            const foundUser = users.find(
                users=> users.email === Login.email &&
                users.password === Login.password
            )
            if (foundUser) {
                if (foundUser.allow === true) {
                  localStorage.setItem("loggedInUser",JSON.stringify(foundUser))
                  povuka("/")  
                }else{
                    alert ("sorry.. you are blocked ⚠️")
                }
                
            }else {
                alert("emailoo passwordoo thetti⚠️")
            } 
        })
        
    }
    return(
        <div className="flex flex-col items-center justify-center h-screen  bg-stone-100">
            <div className="bg-stone-900 p-8 rounded-2xl w-96">
                <h1 className="text-stone-200 font-bold text-3xl text-center mb-7">WELCOME BACK</h1>
             <form onSubmit={handlesubmit} className="flex flex-col items-center">
              <input autoComplete="off" className="w-full border border-gray-300 rounded-2xl px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200" type="email" placeholder="your email" value={Login.email} onChange={(e)=>setLogin({...Login,email:e.target.value})}/>
              <input autoComplete="new-password" type="password" className="w-full border border-gray-300 rounded-2xl outline-none px-4 mt-2 py-3 focus:border-black bg-stone-200" placeholder="your pass" value={Login.password} onChange={(e)=>setLogin({...Login,password:e.target.value})}/>
              <button className="bg-rose-900 text-stone-100  py-2 rounded-full text-sm w-full mt-3 ">LOGIN</button>
             </form> 
             <div className="flex gap-4 justify-between p-3 ">
              <span className="text-stone-100">dont have an account!</span>
              <Link to="/register" className="text-rose-400">Register..</Link>                
             </div>
            </div>
            
        </div>
    )
}
export default LoginPage