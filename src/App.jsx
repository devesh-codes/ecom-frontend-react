import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import ProductList from "./admin/ProductList.jsx";
import Navbar from "./components/Navbar.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import CheckOutAddress from "./pages/CheckOutAddress.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";



function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/signup",
        element: <Signup />
      },
      {
        path: "/products/:id",
        element: <ProductDetails />
      },
      {
        path: "/cart",
        element: <Cart />
      },
      {
        path: "/admin/products",
        element: <ProductList />
      },
      {
        path: "/admin/products/add",
        element: <AddProduct />
      },
      {
        path: "/admin/products/update/:id",
        element: <EditProduct />
      },
      {
        path: "/checkout",
        element: <Checkout />
      },
      {
        path: "/checkout-address",
        element: <CheckOutAddress />
      },
      {
      path: "/order-success/:id",
        element: <OrderSuccess />
      }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}