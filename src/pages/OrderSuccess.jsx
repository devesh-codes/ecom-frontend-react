import React from "react";
import { useParams } from "react-router-dom";

const OrderSuccess = () => {
  const { id } = useParams();

  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="max-w-2xl mx-auto p-6 text-center">
      <h1 className="text-3xl font-bold mb-4">
        Order Placed Successfully!
      </h1>

      <p className="text-lg mb-6">
        Your order ID is:
        <span className="font-mono bg-gray-100 px-2 py-1 rounded ml-2">
          {id}
        </span>
      </p>

      <button
        onClick={goHome}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Continue Shopping
      </button>
    </div>
  );
};

export default OrderSuccess;