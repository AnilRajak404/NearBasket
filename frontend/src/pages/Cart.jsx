/**
 * Cart.jsx
 *
 * This page displays the user's shopping cart, allowing them to review items,
 * adjust quantities, and proceed to the checkout flow. It pulls cart data from the
 * Redux store and provides navigation to the address form for order placement.
 */
import React from "react";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, ShoppingCart } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { setCart } from "@/redux/productSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { useEffect } from "react";
export const Cart = () => {
  const { cart } = useSelector((state) => state.product);
  console.log(cart);

  const validItems = cart?.items?.filter(item => item && item.productId) || [];
  const subtotal = validItems.reduce((acc, item) => acc + (item.productId?.productPrice || 0) * item.quantity, 0);
  const shipping = subtotal > 299 ? 0 : 10;

  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const API = "http://localhost:8000/api/v1/cart";
  const accessToken = localStorage.getItem("accessToken");

  const loadCart = async () => {
    try {
      const res = await axios.get(`${API}/`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      if (res.data.success) {
        dispatch(setCart(res.data.cart));
      }
    } catch (error) {
      console.log("Load Cart Error:", error);
    }
  };

  const handleUpdateQuantity = async (productId, type) => {
    try {
      const res = await axios.put(
        `${API}/update`,
        { productId, type },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        dispatch(setCart(res.data.cart));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemove = async (productId) => {
    try {
      const res = await axios.delete(`${API}/remove`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        data: { productId },
      });
      if (res.data.success) {
        dispatch(setCart(res.data.cart));
        toast.success("Product removed from cart");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCart();
  }, [dispatch]);

  return (
    <div className="bg-gray-100 min-h-screen pt-24 pb-10 px-6">
      {validItems.length > 0 ? (
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold mb-8">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* LEFT SIDE - CART ITEMS */}
            <div className="lg:col-span-2 space-y-8">
              {validItems.map((product, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm p-6 flex items-center justify-between"
                >
                  {/* Product Info */}
                  <div className="flex items-center gap-6 w-[420px]">
                    <img
                      src={product?.productId?.productImg?.[0]?.url}
                      alt=""
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div>
                      <h2 className="font-semibold text-gray-800 truncate max-w-[300px]">
                        {product?.productId?.productName}
                      </h2>
                      <p className="text-gray-500 text-sm">
                        ₹{product?.productId?.productPrice}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={() =>
                        handleUpdateQuantity(product.productId?._id, "decrease")
                      }
                      variant="outline"
                      size="icon"
                      className="w-8 h-8"
                    >
                      -
                    </Button>

                    <span className="font-medium text-lg">
                      {product.quantity}
                    </span>

                    <Button
                      onClick={() =>
                        handleUpdateQuantity(product.productId?._id, "increase")
                      }
                      variant="outline"
                      size="icon"
                      className="w-8 h-8"
                    >
                      +
                    </Button>
                  </div>

                  {/* Item Price */}
                  <div className="font-semibold w-28 text-right">
                    ₹{(product.productId?.productPrice || 0) * product.quantity}
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => handleRemove(product?.productId?._id)}
                    className="flex items-center gap-1 text-red-500 hover:text-red-600 text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE - ORDER SUMMARY */}
            <div>
              <div className="bg-white rounded-2xl shadow-md p-6 sticky top-28">
                <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

                <div className="flex justify-between text-sm mb-4">
                  <span>Subtotal ({validItems.length} items)</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between text-sm mb-4">
                  <span>Shipping</span>
                  <span>₹{shipping}</span>
                </div>

                <div className="flex justify-between text-sm mb-4">
                  <span>Tax (5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between font-bold text-lg mb-6">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <div className="space-y-3 pt-4">
                  <div className="flex space-x-2">
                    <Input placeholder="Promo Code" />
                    <Button variant="outline">Apply </Button>
                  </div>
                  <Button onClick ={() =>navigate('/address')} className="w-full bg-pink-600 hover:bg-pink-700 rounded-xl py-3">
                    PLACE ORDER
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Link to="/products">Continue Shopping</Link>
                  </Button>
                </div>
                <div className=" text-sm text-muted-foreground pt-4">
                  <p>* Free shipping on orders over 299</p>
                  <p>* 30-days return policy </p>
                  <p>* Secure checkout with SSL encryption</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center">
          {/* Icon */}
          <div className="bg-pink-100 p-6 rounded-full">
            <ShoppingCart className="w-16 h-16 text-pink-600" />
          </div>
          {/* title */}
          <h2 className="mt-6 text-2xl font-bold text-gray-800">
            {" "}
            Your Card is Empty{" "}
          </h2>
          <p className="mt-2 text-gray-600">
            {" "}
            Looks like you haven't added anything to your cart yet{" "}
          </p>
          <Button
            onClick={() => navigate("/products")}
            className="mt-6  text-gray-600 text-white py-3  px-6 hover:bg-pink-700"
          >
            {" "}
            Start Shopping{" "}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Cart;
