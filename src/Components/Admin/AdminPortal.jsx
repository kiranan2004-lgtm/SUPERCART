import React from 'react'
import Navbar from '../Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../../Pages/Home'
import Products from '../../Pages/Products'
import ViewMore from '../../Pages/ViewMore'
import AddProducts from './AddProducts'
import Users from './Users'
import AddUsers from './AddUsers'

const AdminPortal = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="viewmore/:id" element={<ViewMore />} />
        <Route path="addproducts" element={<AddProducts />} />
        <Route path="users" element={<Users />} />
        <Route path="addusers" element={<AddUsers />} />
      </Routes>
    </>
  )
}

export default AdminPortal