import React from 'react'
import { useEffect,useState } from 'react'
import api from "../api/axios.js"

import { Link } from 'react-router-dom'


const Home = () => {
  const [product, setProduct] = useState([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")

  const loadProducts = async ()=>{
    const res = await api.get(`/products?search=${search}&category=${category}`);
    setProduct(res.data)
  }
  useEffect(()=>{ 
    loadProducts()
  },[search, category])

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if(!userId) return alert("Please login to add to cart");

    const res = await api.post("/cart/add", { userId, productId });
    const totalItems = res.data.items.reduce((total, item) => total + item.quantity, 0);
     localStorage.setItem("cartCount", totalItems);
  
    window.dispatchEvent(new Event("cartUpdated"));
  }
  

 return (
<div className="bg-gray-100 min-h-screen p-8">

{/* HEADER */}



{/* HERO + SIDEBAR */}
<div className="grid grid-cols-3 gap-6">

{/* HERO CARD */}



{/* SIDEBAR */}
<div className="flex flex-col gap-6">





</div>

</div>


<div className="flex justify-between items-center bg-white rounded-2xl p-4 shadow mb-6">

{/* <h1 className="text-xl font-bold">Nitec.</h1>  */}

<input
type="text"
placeholder="Search products..."
className="bg-gray-100 px-4 py-2 rounded-full w-96"
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>


</div>
{/* PRODUCTS */}
<div className="mt-10">

<h2 className="text-2xl font-bold mb-6">Products</h2>

<div className="grid grid-cols-1 md:grid-cols-4 gap-6">

{product.map((product)=>(
<div key={product._id} className="bg-white rounded-2xl p-4 shadow hover:shadow-lg">

<Link to={`/products/${product._id}`}>

<img
src={product.image}
className="h-40 w-full object-cover rounded-lg"
/>

<h3 className="mt-3 font-semibold">
{product.title}
</h3>

<p className="text-gray-500">
Rs {product.price}
</p>

</Link>

<button
onClick={()=>addToCart(product._id)}
className="bg-blue-500 text-white w-full mt-3 py-2 rounded-lg"
>
Add To Cart
</button>

</div>
))}

</div>

</div>

</div>
)
}

export default Home
