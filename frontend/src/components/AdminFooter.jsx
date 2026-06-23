import React from "react";

const AdminFooter = () => {
  return (
    <footer className="pl-[320px] bg-gray-100 text-gray-500 py-6 text-center text-sm border-t border-gray-200 z-20 relative w-full">
      <div className="w-full px-8 flex flex-col md:flex-row justify-between items-center">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-pink-600 font-semibold">NearBasket Admin</span>. All rights reserved.
        </p>
        <div className="flex gap-4 mt-2 md:mt-0 text-gray-400">
          <span className="cursor-pointer hover:text-gray-700 transition">Terms of Service</span>
          <span className="cursor-pointer hover:text-gray-700 transition">Privacy Policy</span>
          <span className="cursor-pointer hover:text-gray-700 transition">Support</span>
        </div>
      </div>
    </footer>
  );
};

export default AdminFooter;
