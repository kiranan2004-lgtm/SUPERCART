import React from 'react'
import Navbar from '../Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../../Pages/Home'
import Products from '../../Pages/Products'
import ViewMore from '../../Pages/ViewMore'
import About from '../../Pages/About'
import Cart from '../../Pages/Cart'
const UsersPortal = () => {
  return (
    <>
    <Navbar></Navbar>
    <Routes>
        <Route index element={<Home/>} />
        <Route path="products" element={<Products />} />
        <Route path="viewmore/:id" element={<ViewMore />} />
        <Route path="cart" element={<Cart />} />
        <Route element={<About/>} path='about/'/>
      </Routes>
    </>
  )
}
export default UsersPortal