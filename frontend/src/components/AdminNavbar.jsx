import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import axios from "axios";
import { toast } from "sonner";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/redux/userSlice";

const AdminNavbar = () => {
  const { user } = useSelector((store) => store.user);
  const accessToken = localStorage.getItem("accessToken");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/user/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
      if (res.data.success) {
        localStorage.removeItem("accessToken");
        dispatch(setUser(null));
        toast.success(res.data.message);
        navigate('/login');
      }
    } catch (error) {
      console.log(error);
      localStorage.removeItem("accessToken");
      dispatch(setUser(null));
      toast.success("Logged out successfully");
      navigate('/login');
    }
  };

  return (
    <header className="bg-gray-900 text-gray-200 fixed w-full z-30 border-b border-gray-700 shadow-md">
      <div className="max-w-full px-8 flex justify-between items-center py-3">
        {/* logo section */}
        <div className="flex items-center gap-3">
          <Link to="/dashboard/sales" className="flex items-center">
            <span className="text-2xl font-extrabold text-pink-500 tracking-tight">NearBasket</span>
            <span className="ml-2 px-2 py-0.5 bg-gray-700 text-gray-200 rounded-md text-xs font-semibold uppercase tracking-wider">Admin Panel</span>
          </Link>
        </div>

        {/* nav section */}
        <nav className="flex gap-8 justify-between items-center">
          <ul className="flex gap-6 items-center text-sm font-medium">
            <li>
              <Link to="/" className="hover:text-pink-400 transition flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                View Store
              </Link>
            </li>
            {user && (
              <li className="flex items-center gap-2 border-l border-gray-700 pl-6">
                <span className="text-gray-400">Welcome, </span>
                <span className="font-semibold text-white">{user.firstName}</span>
              </li>
            )}
          </ul>
          
          <Button onClick={logoutHandler} size="sm" className="bg-red-600 hover:bg-red-700 text-white border-0 shadow cursor-pointer">
            Logout
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default AdminNavbar;
