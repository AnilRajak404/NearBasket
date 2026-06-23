import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Verify from './pages/Verify.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import Footer from './components/Footer.jsx';
import AdminNavbar from './components/AdminNavbar.jsx';
import AdminFooter from './components/AdminFooter.jsx';
import Sidebar from './components/Sidebar.jsx';
import Profile from './pages/Profile.jsx';
import Products from './pages/Products.jsx';
import Cart from './pages/Cart.jsx';
import AddressForm from "./pages/AddressForm";
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AdminSales from './pages/admin/AdminSales.jsx';
import AdminProduct from './pages/admin/AdminProduct.jsx';
import AdminOrders from './pages/admin/AdminOrders.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import UserInfo from './pages/admin/UserInfo.jsx';
import ShowUserOrders from './pages/admin/ShowUserOrders.jsx';
import AddProduct from './pages/admin/AddProduct.jsx';
import RoleList from './pages/admin/RoleList.jsx';
import RoleCreate from './pages/admin/RoleCreate.jsx';
import UserCreate from './pages/admin/UserCreate.jsx';

import SingleProduct from './pages/SingleProduct.jsx';
import Success from "./pages/Success.jsx";

const router = createBrowserRouter([
  {
    path: '/',
    element: <><Navbar /><Home /> <Footer /></>
  },
   {
    path: '/signup',
    element: <><Signup /></>
  },
   {
    path: '/login',
    element: <><Login /></>
  },

  {
    path: '/verify',
    element: <><Verify /></>
  },
   {
    path: '/verify/:token',
    element: <><VerifyEmail /></>
  },

  {
    path: '/profile/:userId',
    element: <ProtectedRoute><Navbar /><Profile /></ProtectedRoute>
  },

  {
    path: '/cart',
    element: <ProtectedRoute><Navbar /><Cart /></ProtectedRoute>
  },

  {
    path: '/address',
    element: <ProtectedRoute><AddressForm /></ProtectedRoute>
  },

   {
    path: '/products',
    element: <><Navbar /><Products /></>
  },

   {
    path: '/products/:id',
    element: <><Navbar /><SingleProduct /></>
  },

  {
  path: "/success",
  element: <Success />
},

  {
    path: '/dashboard',
    element: (
      <ProtectedRoute adminOnly={true}>
        <div className="flex flex-col min-h-screen">
          <AdminNavbar />
          <div className="flex-grow">
            <Dashboard />
          </div>
          <AdminFooter />
        </div>
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'sales',
        element: <  AdminSales />
      },
      {
        path: 'products',
        element: <AdminProduct />
      },
      {
        path: 'orders',
        element: <AdminOrders />
      },
      {
        path: 'users',
        element: <AdminUsers />
      },
      {
        path: 'users/:id',
        element: <UserInfo />
      },
      {
        path: 'user/orders/:userId',
        element: <ShowUserOrders />
      },
      { path: 'add-product', element: <AddProduct /> },
      { path: 'roles', element: <RoleList /> },
      { path: 'roles/create', element: <RoleCreate /> },
      { path: 'roles/edit/:id', element: <RoleCreate /> },
      { path: 'users/create', element: <UserCreate /> },
    ]
  },
])

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
