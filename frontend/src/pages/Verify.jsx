import React from 'react'
import logo from '../assets/image/111.png'

const Verify = () => {
  return (
    <div className="relative w-full h-[760px] overflow-hidden">
      <div className="min-h-screen flex items-center justify-center bg-pink-100 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">

          <img
            src={logo}
            alt="NearBasket Logo"
            className="w-20 h-20 mx-auto mb-4 object-contain"
          />
          <h2 className="text-2xl font-semibold text-green-500 mb-4">
            Check Your Email
          </h2>
          <p className='text-gray-400 text-sm'>
            We've sent you an email to verify your account. Please check your inbox and click  the Verification link 
          </p>

        </div>
      </div>
    </div>
  )
}

export default Verify
