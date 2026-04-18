import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Dashboard from '../pages/Dashboard'
import Orders from '../pages/Orders'
import Customers from '../pages/Customers'
import Products from '../pages/Products'
import Signin from '../Auth/Signin'

const AppRoutes = () => {
  return (
    <div>
    <Routes>
    <Route path='/' element={<Signin/>}></Route>
    <Route path="/dashboard" element={<Layout />}>
    <Route index element={<Dashboard/>}></Route>
    <Route path="orders" element={<Orders />} />
    <Route path="customers" element={<Customers />} />
    <Route path="products" element={<Products/>} />
    </Route>
    </Routes> 
    </div>
  )
}

export default AppRoutes
