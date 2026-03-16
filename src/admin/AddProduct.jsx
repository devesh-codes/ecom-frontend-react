import React from 'react'
import { useState } from 'react'
import api from "../API/axios"
import {useNavigate} from "react-router-dom"


export default function AddProduct(){
    const [form, setForm] = useState({
        title:"",
        description:"",
        price:"",
        category:"",
        image:"",
        stock:""

    })

    const navigate = useNavigate()

    const handleChange = (e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async (e)=>{
        e.preventDefault()
        try {
            await api.post("products/add", form)
            navigate("/admin/products")
        } catch (error) {
            console.log("error in product adding", error);
        }

    }

    return (
        <>
        <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">

            <h2>Add new product</h2>
            <form onSubmit={handleSubmit} className='space-y-3' >

                {
                    Object.keys(form).map((key)=>{
                     return (   <input 
                        key={key}
                        name={key}
                        onChange={handleChange}
                        placeholder={key}
                        className='w-full p-2 border-gray-300 rounded'
                        />
                        )
                    })

                }
                <button type='submit' className='w-full bg-blue-500 text-white' >Product add</button>
            </form>
        </div>
        
        </>
    )
}
