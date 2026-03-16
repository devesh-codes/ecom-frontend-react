import React, { useEffect, useState } from 'react'
import api from '../API/axios'
import { Link } from 'react-router-dom'



const ProductList = () => {
    const [products, setProducts] = useState([])
 
    const loadProducts = async ()=>{
            const res = await api.get("/products");
            setProducts(res.data)
    }

    const deletedProduct = async (id)=>{
        try {
            await api.delete(`/products/delete/${id}`)
            alert("Product deleted successfully")
            loadProducts()
        } catch (error) {
            console.log("error in product delete");
        }
    }


    useEffect(()=>{
        loadProducts()
    },[])
  return (
    <>
    <div className="max-w-4xl mx-auto mt-10 ">
        <div className="flex justify-between items-center mb-6 ">
            <h2>Product list</h2>
                        <Link 
                to={"/admin/products/add"} 
                className='bg-blue-500 text-white px-4 py-2 rounded'
                >
                Add Product
                </Link>
        </div>

        <table className='w-full table-auto border-collapse border' >
        <thead>
            <tr>
                <th className='border border-gray-200 px-4 pt-2' >Title</th>
                <th className='border border-gray-200 px-4 pt-2' >Price</th>
                <th className='border border-gray-200 px-4 pt-2' >Stock</th>
                <th className='border border-gray-200 px-4 pt-2' >action</th>
            </tr>

        </thead>

            <tbody>
                {
                    products.map((product)=>(
                        <tr key={product._id} >
                            <td className="border px-4 py-2 ">{product.title}</td>
                            <td className="border px-4 py-2 ">{product.price}</td>
                            <td className="border px-4 py-2 ">{product.stock}</td>
                           <Link to={`/admin/products/update/${product._id}`} >Edit</Link>
                           <button onClick={()=> deletedProduct(product._id)} className='text-red-500' >Delete</button>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
    
    </>
  )
}

export default ProductList