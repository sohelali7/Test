"use client";
import React from "react";
import { FaCheckCircle, FaUndoAlt, FaDollarSign, FaTags } from "react-icons/fa";

interface PricingProps {
  title: string;
  price: number;
  description: string;
  features: string[];
  buttonText: string;
  guarantee: string[];
}

const pricingData: PricingProps = {
  title: "Premium PRO",
  price: 329,
  description: "billed just once",
  features: [
    "Upload as many products as you want.",
    "No Transaction Fees",
    "Boost product visibility starting at $",
    "24/7 support and consulting",
  ],
  buttonText: "Get Started",
  guarantee: [
    "30 days money back Guarantee",
    "No setup fees - 100% hassle-free",
    "No monthly subscription - Pay once and for all",
  ],
};

export const Pricing: React.FC = () => {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-[5vw] bg-customLightPurple">
       <div className="text-center flex-wrap " >
           <p
             className="text-center text-white font-light text-[1rem] 2xl:text-[1.5vw]" 
           >
           Pricing -
           </p>
           <h1
             className="text-center text-white text-[1.5rem] 2xl:text-[2.5vw] font-semibold mb-6"
             
           >
             Simple And Transparent Pricing
           </h1>
       </div>
      <div className="">

        {/* Pricing Box */}
        <div className="bg-gray-100 p-6 mt-6 rounded-lg flex flex-col md:flex-row items-center">
          {/* Left Side - Price */}
          <div className="w-full md:w-1/3 text-center p-4">
            <h3 className="text-lg font-bold text-gray-800">{pricingData.title}</h3>
            <p className="text-3xl font-extrabold text-gray-900">${pricingData.price}</p>
            <p className="text-gray-600">{pricingData.description}</p>
            <button className="mt-4 bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition">
              {pricingData.buttonText}
            </button>
          </div>

          {/* Right Side - Features */}
          <div className="w-full md:w-2/3 p-4">
            {pricingData.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-700 mb-2">
                <FaCheckCircle className="text-purple-500" />
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="flex justify-between items-center mt-5">
          <div className="flex items-center gap-2">
            <FaUndoAlt className="text-purple-500" />
            <p>{pricingData.guarantee[0]}</p>
          </div>
          <div className="flex items-center gap-2">
            <FaTags className="text-purple-500" />
            <p>{pricingData.guarantee[1]}</p>
          </div>
          <div className="flex items-center gap-2">
            <FaDollarSign className="text-purple-500" />
            <p>{pricingData.guarantee[2]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

