
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo1.png";
import api from "../api/axios.js";
import { IoCartOutline } from "react-icons/io5";

const Navbar = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  const userId = localStorage.getItem("userId");

  const loadCartCount = async () => {
    if (!userId) {
      setCount(0);
      return;
    }

    try {
      const res = await api.get(`/cart/${userId}`);

      const totalItems =
        res.data?.items?.reduce((total, item) => total + item.quantity, 0) || 0;

      setCount(totalItems);
    } catch (error) {
      console.log("Cart load error:", error);
      setCount(0);
    }
  };

  useEffect(() => {
    loadCartCount();

    window.addEventListener("cartUpdated", loadCartCount);

    return () => {
      window.removeEventListener("cartUpdated", loadCartCount);
    };
  }, [userId]);

  const logout = () => {
    localStorage.clear();
    setCount(0);
    navigate("/login");
  };

  return (
    <nav className="flex justify-between p-4 shadow">
      <Link to="/" className="font-bold text-xl">
        <img src={logo} width={140} height={100} alt="Logo" />
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/cart" className="relative text-xl">
          <IoCartOutline  />


          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
              {count}
            </span>
          )}
        </Link>

        {!userId ? (
          <>
            <Link to="/login" className="text-xl">
              Login
            </Link>
            <Link to="/signup" className="text-xl">
              Sign up
            </Link>
          </>
        ) : (
          <button onClick={logout} className="text-xl">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
