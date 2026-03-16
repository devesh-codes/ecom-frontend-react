import React from 'react'
import api from '../API/axios.js'
import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");
    const [cart, setCart] = useState(null);

    const loadCart = async () => {
        if(!userId) return;
        const res = await api.get(`/cart/${userId}`);
        setCart(res.data);
    }    

    useEffect(()=>{
        loadCart();
    }, [userId])

    const removeFromCart = async (productId) => {
        await api.post(`/cart/remove`, { userId, productId });
        loadCart();
        window.dispatchEvent(new Event("cartUpdated"));
    }   

    const updateQuantity = async (productId, quantity) => {
        if(quantity === 0){
            await removeFromCart(productId);
            return;
        }
        await api.post(`/cart/update`, { userId, productId, quantity });
        loadCart();
        window.dispatchEvent(new Event("cartUpdated"));
    }

    if(!cart) return <div>Loading...</div>

    const totalPrice = cart.items.reduce((total, item) => total + item.productId.price * item.quantity, 0);
  return (
   <>
   <div className="max-w-4xl mx-auto p-6 ">
    <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
    {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
    ) : (
        <div>
            {cart.items.map((item) => (
                <div key={item.productId._id} className="flex items-center justify-between border-b py-4">
                    <div>
                        <img src={item.productId.image} alt={item.productId.title} className="w-20 h-20 object-cover rounded" />
                        <h3 className="text-lg font-semibold">{item.productId.name}</h3>
                        <p className="text-gray-600">${item.productId.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => updateQuantity(item.productId._id, item.quantity - 1)} className="bg-gray-300 text-gray-700 py-1 px-3 rounded-full">
                            -
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} className="bg-gray-300 text-gray-700 py-1 px-3 rounded-full">
                            +
                        </button>
                        <button onClick={() => removeFromCart(item.productId._id)} className="bg-red-500 text-white py-1 px-3 rounded-full">
                            Remove
                        </button>
                    </div>
                </div>
            ))}
            <div className="mt-6">
                <h3 className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</h3>
            </div>
            <button onClick={() => navigate('/checkout')} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                Proceed to Checkout
            </button>
        </div>
    )}
   </div>
   
   </>
  )
}

export default Cart