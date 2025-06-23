"use client";

import { FaCheckCircle } from "react-icons/fa";
import Image from "next/image";
import { ImageRegistry } from "@/constants";
import { Button } from "@/components";
import {
  MoneyBackIcon,
  MonthlySubscriptionIcon,
  SetUpFeesIcon,
} from "@/features/icons";

/**
 * Interface for Pricing Component Props
 */
interface PricingProps {
  title: string;
  price: number;
  description: string;
  features: string[];
  buttonText: string;
  guarantee: string[];
}

/**
 * Pricing Component
 * 
 * This component displays the pricing section for the Asrae Marketplace.
 * It includes details about the pricing plan, its features, and a guarantee section.
 */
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

/**
 * Pricing Component
 * 
 * This component renders the pricing details, including plan features, pricing,
 * and guarantee information. It ensures a responsive layout and uses icons for
 * enhanced user experience.
 */
export function Pricing() {
  return (
    <div className="bg-customLightPurple">
      {/* Background Image */}
      <Image
        src={ImageRegistry.BgSaller}
        alt={""}
        className="absolute object-cover"
      />
      <div className="relative z-10 px-4 md:px-10 xl:px-[6vw] py-[5vw]">
        {/* Section Header */}
        <div className="text-center flex-wrap ">
          <p className="text-center text-white font-light text-[1rem] 2xl:text-[1.5vw]">
            Pricing -
          </p>
          <h1 className="text-center text-white text-[1.5rem] 2xl:text-[2.5vw] font-semibold mb-6">
            Simple And Transparent Pricing
          </h1>
        </div>
        <div className="flex justify-center items-center flex-col">
          {/* Pricing Box */}
          <div className="bg-gray-100 mt-6 rounded-lg flex flex-col md:flex-row items-center 2xl:w-[76vw] 2xl:h-[20vw] ">
            {/* Left Side - Price */}
            <div className="w-full md:w-1/2 flex flex-col justify-center text-center p-4 bg-teal-100 rounded-lg h-[20rem] xl:h-[20vw] ">
              <h3 className="text-[1.1rem] 2xl:text-[1.2vw] font-bold text-gray-800">
                {pricingData.title}
              </h3>
              <p className="text-[3.5rem] 2xl:text-[5vw] font-extrabold text-gray-900">
                AED{pricingData.price}
              </p>
              <p className="text-gray-600 text-[1.1rem] 2xl:text-[1.2vw] font-bold">
                {pricingData.description}
              </p>
              <div className="flex justify-center text-center p-4">
                <Button customeclass=""
                  variant="teal"
                  title={pricingData.buttonText}
                  widthClass="w-[10rem] 2xl:w-[12vw]"
                ></Button>
              </div>
            </div>

            {/* Right Side - Features */}
            <div className="w-full md:w-1/2 p-4 gap-4 2xl:pl-[2vw]">
              <p className="text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw] py-8 ">
                Access these features when you get this pricing package for your
                business.
              </p>

              {pricingData.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-700 mb-2"
                >
                  <FaCheckCircle className="text-purple-500 w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw] " />
                  <p className="text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw] ">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Guarantee Section */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-5 gap-4 w-[18rem] md:w-[44rem] lg:w-[52rem] 2xl:w-[76vw]">
            {pricingData.guarantee.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-2 w-full sm:w-auto">
                {index === 0 && <MoneyBackIcon customSize="w-[3rem] h-[3rem] 2xl:w-[3.5vw] 2xl:h-[3.5vw]" />}
                {index === 1 && <SetUpFeesIcon customSize="w-[3rem] h-[3rem] 2xl:w-[3.5vw] 2xl:h-[3.5vw]" />}
                {index === 2 && <MonthlySubscriptionIcon customSize="w-[3rem] h-[3rem] 2xl:w-[3.5vw] 2xl:h-[3.5vw]" />}
                <p className="block text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw] text-white">
                  {guarantee}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
