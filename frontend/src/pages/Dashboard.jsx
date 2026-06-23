/**
 * Dashboard.jsx
 *
 * This layout component renders the admin dashboard container. It includes the
 * sidebar navigation and an <Outlet> for nested admin routes such as sales,
 * products, orders, and users. It serves as the main entry point for the admin
 * section of the application.
 */
import React from 'react'
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <h1>Hello Dashboard</h1>
        <Outlet />
      </div>
    </div>
  )
}

export default Dashboard