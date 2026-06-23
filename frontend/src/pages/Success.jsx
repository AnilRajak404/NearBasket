/**
 * Success.jsx
 *
 * This page displays a confirmation after a successful payment. It shows a
 * success icon, a message, and offers buttons to continue shopping or view the
 * user's orders.
 */
import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react"; 

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-lg  p-10 max-w-md w-full text-center">
        <div className="flex justify-center">
          <CheckCircle className=" h-20 w-20  text-green-500" />
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mt-6">Payment Successful!</h1>

        <p className="text-gray-600 mt-2">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => navigate("/products")}
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/orders")}
            className="bg-pink-300 hover:bg-pink-400 text-gray-800 font-bold py-2 px-4 rounded"
          >
            View My Orders
          </button>

        </div>
      </div>


    </div>

   
  );
};

export default Success;