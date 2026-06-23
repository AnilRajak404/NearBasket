import React from "react";
import { ShoppingCart } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import axios from "axios";
import { toast } from "sonner";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/redux/userSlice";

const Navbar = () => {
  const { user } = useSelector((store) => store.user);
  const { cart } = useSelector((store) => store.product)

  const accessToken = localStorage.getItem("accessToken");
  const admin = user?.role === "admin" ? true : false;
  const dispatch = useDispatch();
  const navigate = useNavigate()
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
      // Force local logout if server request fails (e.g. token expired)
      localStorage.removeItem("accessToken");
      dispatch(setUser(null));
      toast.success("Logged out successfully");
      navigate('/login');
    }
  };
  return (
    <header className="bg-pink-50 fixed w-full z-20 border-b border-pink-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3">
        {/* logo section */}
        <div>
          <img src="\near1.jpg" alt="" className="w-[200px]" />
        </div>

        {/* nav section */}

        <nav className="flex gap-10 justify-between items-center">
          <ul className="flex gap-7 items-center text-xl font-semibold">
            <Link to={"/"}>
              {" "}
              <li> Home</li>{" "}
            </Link>
            <Link to={"/products"}>
              {" "}
              <li> Products</li>{" "}
            </Link>
            {user && <Link to={`/profile/${user._id}`}>Hello, {user.firstName}

            </Link>}
            


          </ul>

          <Link to={"/cart"} className="relative">
            <ShoppingCart />
            <span className="bg-pink-500 rounded-full absolute text-white -top-3 -right-5 px-2">
              {cart?.items?.length || 0}
            </span>
          </Link>
          {user ? (
            <Button onClick={logoutHandler} className="bg-pink-600 text-white curser-pointer">
              Logout
            </Button>
          ) : (
            <Button onClick={() => navigate('/login')} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white cursor-pointer px-6 py-2 rounded-lg shadow-md hover:scale-105 transition">
              Login
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
