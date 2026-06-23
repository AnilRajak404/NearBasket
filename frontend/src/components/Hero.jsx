import React from "react";
import { Button } from "./ui/button";

export const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-green-600 text-white to-green-300 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              NearBasket - M.P Ka Apna App
            </h1>
            <p className="text-xl mb-6 text-green-100">
             Fresh groceries delivered to your doorstep — fast, affordable, and always reliable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-green-600 hover:bg-green-100">
                Shop Now
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white  hover:text-green-600 bg-transparant"
              >
                View Deals
              </Button>
            </div>
          </div>
          <div className="relative">
            <img src="/1121.jpg" alt=""  width={400} height={400} className="rounded-lg shadow-2xl mt-20 ml-50 " />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero
