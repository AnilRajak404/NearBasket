/**
 * AddressForm.jsx
 *
 * This page allows users to manage shipping addresses and proceed to checkout.
 * It provides a form for adding a new address, lists saved addresses, and
 * integrates with Razorpay for payment processing. The component interacts with
 * the Redux product slice to read/write cart and address data.
 */
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import {
  addAddress,
  deleteAddress,
  setSelectedAddress,
  setCart,
} from "@/redux/productSlice";

import axios from "axios";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AddressForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart, addresses, selectedAddress } = useSelector(
    (store) => store.product,
  );

  const [showForm, setShowForm] = useState(addresses?.length === 0);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  useEffect(() => {
    if (addresses?.length === 0) {
      setShowForm(true);
    }
  }, [addresses]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const accessToken = localStorage.getItem("accessToken");
        if (accessToken) {
          const res = await axios.get("http://localhost:8000/api/v1/cart/", {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          if (res.data.success) {
            dispatch(setCart(res.data.cart));
          }
        }
      } catch (error) {
        console.log("Load Cart Error in AddressForm:", error);
      }
    };
    loadCart();
  }, [dispatch]);

  // INPUT CHANGE

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE ADDRESS

  const handleSave = () => {
    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.email ||
      !formData.address
    ) {
      return toast.error("Please fill all fields");
    }

    dispatch(addAddress(formData));

    toast.success("Address Saved");

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    });

    setShowForm(false);
  };

  // PRICE
  const validItems = cart?.items?.filter(item => item && item.productId) || [];
  const subtotal = validItems.reduce((acc, item) => acc + (item.productId?.productPrice || 0) * item.quantity, 0);
  const shipping = subtotal > 299 ? 0 : (subtotal > 0 ? 10 : 0);
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

const handlePayment = async () => {

  if (selectedAddress === null) {
    return toast.error("Please select address");
  }

  try {

    // LOAD RAZORPAY SDK

    const loadScript = (src) => {
      return new Promise((resolve) => {

        const script = document.createElement("script");

        script.src = src;

        script.onload = () => resolve(true);

        script.onerror = () => resolve(false);

        document.body.appendChild(script);
      });
    };

    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!res) {
      return toast.error("Razorpay SDK Failed");
    }

    // ===========================
    // CREATE ORDER FROM BACKEND
    // ===========================

    const orderRes = await axios.post(

      "http://localhost:8000/api/v1/orders/create-order",

      {
        products: cart?.items || [],

        amount: total,

        tax,

        shipping,

        currency: "INR",
      },

      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );

    console.log("ORDER RESPONSE:", orderRes.data);

    const order = orderRes.data.order;

    // ===========================
    // RAZORPAY OPTIONS
    // ===========================

    const options = {

      key: "rzp_test_StXJ1inTuEbRdx",

      amount: order.amount,

      currency: order.currency,

      name: "NearBasket",

      description: "Order Payment",

      order_id: order.id,

      handler: async function (response) {

        try {

          // VERIFY PAYMENT

          const verifyRes = await axios.post(

            "http://localhost:8000/api/v1/orders/verify-payment",

            {
              razorpay_order_id:
                response.razorpay_order_id,

              razorpay_payment_id:
                response.razorpay_payment_id,

              razorpay_signature:
                response.razorpay_signature,
            },

            {
              headers: {
                Authorization:
                  `Bearer ${localStorage.getItem("accessToken")}`,
              },
            }
          );

          if (verifyRes.data.success) {

            toast.success("Payment Successful");

            dispatch(
              setCart({
                items: [],
                totalPrice: 0,
              })
            );

            navigate("/success");

          } else {

            toast.error("Payment Verification Failed");
          }

        } catch (error) {

          console.log(error);

          toast.error("Verification Failed");
        }
      },

      prefill: {

        name: addresses[selectedAddress]?.fullName,

        email: addresses[selectedAddress]?.email,

        contact: addresses[selectedAddress]?.phone,
      },

      notes: {

        address:
          addresses[selectedAddress]?.address,
      },

      theme: {

        color: "#e6007e",
      },
    };

    const paymentObject =
      new window.Razorpay(options);

    paymentObject.open();

  } catch (error) {

    console.log("PAYMENT ERROR:", error);

    toast.error("Payment Failed");
  }
};

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE */}

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Shipping Address
          </h1>

          {showForm ? (
            <div className="space-y-5">
              {/* FULL NAME */}

              <div>
                <Label>Full Name</Label>

                <Input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Rohit Singh"
                  className="mt-2 h-12"
                />
              </div>

              {/* PHONE */}

              <div>
                <Label>Phone Number</Label>

                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="mt-2 h-12"
                />
              </div>

              {/* EMAIL */}

              <div>
                <Label>Email</Label>

                <Input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rohit@gmail.com"
                  className="mt-2 h-12"
                />
              </div>

              {/* ADDRESS */}

              <div>
                <Label>Address</Label>

                <Input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Main Street Kolkata"
                  className="mt-2 h-12"
                />
              </div>

              {/* CITY + STATE */}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>City</Label>

                  <Input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="mt-2 h-12"
                  />
                </div>

                <div>
                  <Label>State</Label>

                  <Input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="mt-2 h-12"
                  />
                </div>
              </div>

              {/* ZIP + COUNTRY */}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Zip Code</Label>

                  <Input
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    className="mt-2 h-12"
                  />
                </div>

                <div>
                  <Label>Country</Label>

                  <Input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="mt-2 h-12"
                  />
                </div>
              </div>

              {/* BUTTONS */}

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 h-12 text-lg"
                >
                  Save Address
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="h-12"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Saved Addresses</h2>

              {addresses?.length > 0 ? (
                addresses.map((addr, index) => (
                  <div
                    key={index}
                    onClick={() => dispatch(setSelectedAddress(index))}
                    className={`border rounded-xl p-5 cursor-pointer transition relative ${
                      selectedAddress === index
                        ? "border-pink-500 bg-pink-50"
                        : "border-gray-200"
                    }`}
                  >
                    {/* DELETE */}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();

                        dispatch(deleteAddress(index));
                      }}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>

                    <h3 className="font-bold text-lg">{addr.fullName}</h3>

                    <p className="text-gray-700 mt-1">{addr.phone}</p>

                    <p className="text-gray-700">{addr.email}</p>

                    <p className="text-gray-700 mt-1">
                      {addr.address}, {addr.city}, {addr.state}, {addr.zip},{" "}
                      {addr.country}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-10">
                  No Address Found
                </div>
              )}

              {/* ADD BUTTON */}

              <Button
                variant="outline"
                className="w-full h-12 text-base"
                onClick={() => setShowForm(true)}
              >
                + Add New Address
              </Button>

              {/* CHECKOUT BUTTON */}

              <Button
                onClick={handlePayment}
                disabled={selectedAddress === null || validItems.length === 0}
                className="w-full h-12 bg-pink-600 hover:bg-pink-700 text-lg"
              >
                Proceed To Checkout
              </Button>
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}

        <Card className="rounded-2xl shadow-md border-0 sticky top-20">
          <CardHeader>
            <CardTitle className="text-2xl">Order Summary</CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="flex justify-between text-lg">
              <span>Subtotal ({validItems.length}) items</span>

              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between text-lg">
              <span>Shipping</span>

              <span>₹{shipping}</span>
            </div>

            <div className="flex justify-between text-lg">
              <span>Tax</span>

              <span>₹{tax}</span>
            </div>

            <Separator />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>

              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>

            <div className="text-sm text-gray-500 pt-4 space-y-1">
              <p>* Free shipping on orders over ₹299</p>

              <p>* 30-days return policy</p>

              <p>* Secure checkout with SSL encryption</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddressForm;
