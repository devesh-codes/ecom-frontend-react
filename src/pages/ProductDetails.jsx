import React, { useEffect, useState } from 'react'
import api from '../API/axios'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

  const { id } = useParams()
  const [product, setProduct] = useState(null)

  const loadProduct = async ()=>{
    const res = await api.get(`/products`);
    const data = res.data.find((p)=> p._id === id)
    setProduct(data)

  }
  useEffect(()=>{
    loadProduct()
  },[])
  if(!product){
    return <div>Loading...</div>
  }
  return (
    <>
   <div className="max-w-4xl mx-auto mt-10 bg-white p-6 shadow-lg rounded-lg">
      
      <div className="flex flex-col md:flex-row gap-6">
        
        <img
          src={product.image}
          alt={product.title}
          className="w-full md:w-1/3 h-64 object-cover rounded-lg"
        />

        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-semibold mb-3">{product.title}</h2>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-2xl font-bold text-blue-600">Rs {product.price}</p>
          </div>

          <button className="mt-6 w-fit bg-blue-500 text-white py-2 px-6 rounded-lg hover:bg-blue-600 transition">
            Add to Cart
          </button>
        </div>

      </div>

    </div>  
      
    
    </>
  )
}

export default ProductDetails
