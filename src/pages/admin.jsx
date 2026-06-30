import React, { useEffect,useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminNavbar from '../components/adminNav'

function AdminPage() {

  const [products,setProducts] = useState([])
  const [showModel,setShowModel] = useState(false)
  const [selectedProduct,setSelectedProduct] = useState(null)
  const [edtName,setEdtName] = useState("")
  const [edtPrice,setEdtPrice] = useState("")
  const [newName,setNewName] = useState("")
  const [newPrice,setNewPrice] = useState("")
  const [newCategory,setNewCategory] = useState("")
  const [newGender,setNewGender] = useState("")
  const [newDescription,setNewDescription] = useState("")
  const [newImage,setNewImage] = useState("")
  const [cata,setCata] = useState("all")

  const navigate = useNavigate()

  const categories = [...new Set(products.map(product => product.category.trim()))]
  const filteredProducts = cata === "all"
  ? products
  :products.filter(product=>product.category === cata)

  useEffect(() => {
    fetch("http://localhost:3001/products")
    .then(res =>res.json())
    .then(data => setProducts(data))
  },[])
  function handleDel(id) {
    fetch(`http://localhost:3001/products/${id}`,{
      method : "PATCH",
      headers :{"content-type":"application/json"},
      body :JSON.stringify({active:false})
    })
    .then(()=>{
      setProducts(products.map((p)=>p.id===id?{...p,active:false}:p))
    })
  }
  function handleEdt() {
    fetch(`http://localhost:3001/products/${selectedProduct.id}`,{
      method : "PATCH",
      headers : {"content-type": "application/json"},
      body : JSON.stringify({
        name : edtName,
        price : edtPrice
      })
    })
    .then(()=>{
      setProducts(products.map((p)=>
      p.id === selectedProduct.id ? {...p,name :edtName,price:edtPrice}:p
    ))
    setShowModel(false)
    })

  }
  function handleAdd() {
    fetch("http://localhost:3001/products",{
      method:"POST",
      headers:{"content-type":"application/json"},
      body:JSON.stringify({
        name:newName,
        price:newPrice,
        category:newCategory,
        gender:newGender,
        description:newDescription,
        image:newImage,
        active:true
      })
    })
    .then(res=>res.json())
    .then(data=>{setProducts([...products,data])})
  }
  
  return (
    <div className='bg-stone-100 min-h-screen'>
      <div className='bg-stone-900 w-full text-stone-200 p-7 shadow-2xl '>
        <AdminNavbar/>
      </div>
      <div className='flex gap-3 my-4 ml-6'>
        {["all",...categories].map(item=>(
          <button key={item} onClick={()=>setCata(item)} className={cata === item ?`bg-stone-400 text-stone-900 px-4 py-2 rounded-xl`:`bg-stone-900 text-stone-200 px-4 py-2 rounded-xl`}>
            {item}
          </button>
        ))}
      </div>
      <div className='flex p-6 gap-3 text-stone-200'>
        <div className='w-2/3 bg-stone-900 p-6 rounded-xl shadow-xl'>
          <table className='w-full border border-stone-200 rounded-xl overflow-hidden'>
            <thead className='border border-stone-200 '>
              <tr className='border border-stone-200 bg-rose-900  text-stone-200'>
                <th className='border border-stone-200 p-3'>ID</th>
                <th className='border border-stone-200 p-3'>NAME</th>
                <th className='border border-stone-200 p-3'>CATEGORY</th>
                <th className='border border-stone-200 p-3'>EDIT/DELETE</th>
              </tr>
            </thead>
            <tbody className='border border-stone-200'>
              {filteredProducts.map((product,index) =>(
                <tr className='border border-stone-200 hover:bg-stone-200 hover:text-stone-800' key={product.id}>
                  <td className='border border-stone-200 p-3 font-extrabold'>{product.id}</td>
                  <td className='border border-stone-200 p-3'>{product.name}</td>
                  <td className='border border-stone-200 p-3'>{product.category}</td>
                  <td className='border border-stone-200 p-3'><button className='bg-red-900 mb-1 rounded-xl p-1 hover:bg text-stone-200' onClick={()=>handleDel(product.id)}>DELETE</button><button className='bg-red-900 rounded-xl p-1 hover:bg text-stone-200 ml-2' onClick={()=>{
                    setSelectedProduct(product)
                    setShowModel(true)
                  }}>EDIT</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className='w-1/3 bg-stone-900 p-6 rounded-xl h-fit shadow-xl'>
          <div className='flex flex-col  gap-3'>
          <h2 className='text-center text-stone-200 font-bold text-4xl mb-3'>ADD PRODUCT</h2>
          <hr  className='mx-16 pb-4'/>
          <input className='w-full border border-gray-300 rounded-2xl text-stone-900 px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200' placeholder='name' onChange={(e)=>setNewName(e.target.value)} />
          <input className='w-full border border-gray-300 rounded-2xl text-stone-900 px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200' placeholder='price' onChange={(e)=>setNewPrice(e.target.value)} />
          <input className='w-full border border-gray-300 rounded-2xl text-stone-900 px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200' placeholder='category' onChange={(e)=>setNewCategory(e.target.value)} />
          <input className='w-full border border-gray-300 rounded-2xl text-stone-900 px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200' placeholder='gender' onChange={(e)=>setNewGender(e.target.value)} />
          <input className='w-full border border-gray-300 rounded-2xl text-stone-900 px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200' placeholder='description' onChange={(e)=>setNewDescription(e.target.value)} />
          <input className='w-full border border-gray-300 rounded-2xl text-stone-900 px-4 mt-2 py-3 mb-2 outline-none focus:border-black bg-stone-200' placeholder='image' onChange={(e)=>setNewImage(e.target.value)} />
          <hr className='mt-4 mb-3 mx-16' />
          <button onClick={handleAdd} className="bg-rose-900 text-stone-100  py-4 rounded-full text-sm w-full mt-1   ">SAVE</button>
        </div>
        </div>
      </div>
      {showModel && 
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
        <div className='bg-stone-100 p-6 rounded-xl w-96'>
          <h1>EDIT PRODUCT</h1>
          <input defaultValue={selectedProduct?.name} onChange={(e)=>setEdtName(e.target.value)} />
          <input defaultValue={selectedProduct?.price} onChange={(e)=>setEdtPrice(e.target.value)}/>
          <button onClick={()=>setShowModel(false)}>cancel</button><button onClick={handleEdt}>save</button>
        </div>  
      </div>}
    </div>
  )
}

export default AdminPage