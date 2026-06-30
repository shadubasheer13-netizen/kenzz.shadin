import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import Footer from "../components/Footer";

function HomePage() {
    const pookam = useNavigate()
    const [products,setProducts] = useState([])
    const [find,setFind] = useState("")
    const [category,setCategory] = useState("")
    const [sort,setSort] = useState("")
    const filteredProducts = products.filter(product=>
        product.name.toLowerCase().includes(find.toLowerCase())&&
        product.category.toLowerCase().includes(category.toLowerCase())
    )
    let sortedProducts = [...filteredProducts]
    if (sort==="lowToHigh") {
        sortedProducts.sort((a,b) => a.price-b.price)
    }
    if (sort==="highToLow") {
        sortedProducts.sort((a,b) => b.price-a.price)
    }

    useEffect(()=>{
        fetch("http://localhost:3001/products?active=true")
        .then(res=>res.json())
        .then(data=>setProducts(data))
    },[])


    return(
        <div className=" bg-stone-300 min-h-screen w-screen overflow-x-hidden">
            <Navbar/>
            <div className="px-3 py-5">
             <div className="w-1/2 mx-auto ">
                <input type="text" placeholder="search here" className="w-full border border-gray-300 rounded-full px-5 mt-16 md:mt-20  py-3 outline-none focus:border-black bg-white" value={find} onChange={(e)=>setFind(e.target.value)} />
             </div>
             <div className="flex gap-3 my-4 overflow-x-auto ">
                <button onClick={()=>setCategory("running")} className="bg-stone-900 text-orange-100 px-4 py-2 rounded-full text-sm">RUNNING</button>
                <button onClick={()=>setCategory("sports")} className="bg-stone-900 text-orange-100 px-4 py-2 rounded-full text-sm">SPORTS</button>
                <button onClick={()=>setCategory("casual")} className="bg-stone-900 text-orange-100 px-4 py-2 rounded-full text-sm">CASUAL</button>
                <button onClick={()=>setCategory("outdoor")} className="bg-stone-900 text-orange-100 px-4 py-2 rounded-full text-sm">OUTDOOR</button>
                <button onClick={()=>setCategory("formal")} className="bg-stone-900 text-orange-100 px-4 py-2 rounded-full text-sm">FORMAL</button>
             </div>
             <div className="mb-4">
                <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white outline-none text-sm" onChange={(e) => setSort(e.target.value)}>
                    <option value="">DEFAULT</option>
                    <option value="lowToHigh">⬇️ to ⬆️</option>
                    <option value="highToLow">⬆️ to ⬇️ </option>
                </select>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product,id)=>(
                    <div className="bg-white rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden" key={id} onClick={()=>pookam(`/detailes/${product.id}`)}>
                        <div className="flex justify-center">
                           <img src={product.image} alt={product.name} className="object-cover h-48 w-full" /> 
                        </div>
                        <div className="p-4">
                            <p className="text-xs text-stone-400 uppercase tracking-widest">{product.category}</p>
                            <h1 className="text-base font-semibold mt-1 text-stone-900">{product.name}</h1>
                            <div className="flex justify-between items-center mt-3">
                                <span className="text-lg font-bold text-stone-900">💲{product.price}</span>
                                <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-full">{product.gender}</span>
                            </div>
                        </div>

                    </div>
                ))}
             </div>
            </div>
            <Footer/>
        </div>
    )
}
export default HomePage