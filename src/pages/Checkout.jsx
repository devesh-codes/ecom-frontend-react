import React, { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const userId = localStorage.getItem("userId");

  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    // Fetch cart
    api.get(`/cart/${userId}`).then((res) => {
      setCart(res.data.items || []);
    });

    // Fetch addresses
    api.get(`/address/${userId}`).then((res) => {
      const addresses = res.data.addresses;

      if (!addresses || addresses.length === 0) {
        navigate("/checkout-address"); // redirect new user to address form
      } else {
        setAddress(addresses);
        setSelectedAddress(addresses[0]);
      }
    });

  }, [userId, navigate]);

  if (cart.length === 0) {
    return <div className="text-center p-6">Cart is empty</div>;
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.productId.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Please select an address");
      return;
    }

    try {
      const res = await api.post("/orders/place", {
        userId,
        address: selectedAddress
      });

      navigate(`/order-success/${res.data.order._id}`);
    } catch (error) {
      console.error("Order error:", error);
      alert("Failed to place order");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <h2 className="text-xl font-semibold mb-3">Select Address</h2>

      {address.map((addr) => (
        <label
          key={addr._id}
          className="block border p-3 rounded mb-3 cursor-pointer"
        >
          <input
            type="radio"
            name="address"
            checked={selectedAddress?._id === addr._id}
            onChange={() => setSelectedAddress(addr)}
          />

          <span className="ml-2 font-semibold">{addr.fullName}</span>

          <div className="ml-6 text-sm text-gray-600">
            {addr.phoneNumber} <br />
            {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
          </div>
        </label>
      ))}

      <h2 className="text-xl font-semibold mt-6">Order Summary</h2>

      <p className="text-lg font-bold">Total: ₹{totalPrice}</p>

      <button
        onClick={placeOrder}
        className="bg-green-600 text-white px-4 py-2 rounded mt-4 hover:bg-green-700"
      >
        Place Order - COD
      </button>

    </div>
  );
};

export default Checkout;