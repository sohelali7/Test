"use client";

import { useState } from "react";
import Image from "next/image";
import { IoMailOutline } from "react-icons/io5";
import { CiLock } from "react-icons/ci";
import { InputField } from "../input-field";
import { ImageRegistry } from "@/constants";
import { Emailverification } from "@/features";

/**
 * SignIn Component
 * This component renders the login page with email and password input fields.
 * It includes a left-side background with a welcome message and a right-side login form.
 */
export function SignIn() {
  // State to manage whether the email verification component should be displayed
  const [showEmailverification, setShowEmailverification] = useState(false);
  
  // State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);
  
  /**
   * Toggles the visibility of the password field.
   */
  const handleButtonChange = () => {
    setShowPassword(!showPassword);
  };
  
  /**
   * Handles the "Forgot Password" click event, showing the email verification component.
   */
  const handleForgotPassword = () => {
    setShowEmailverification(true);
  };
  
  /**
   * Handles returning to the login screen from the email verification screen.
   */
  const handleBackToLogin = () => {
    setShowEmailverification(false);
  };
  
  return (
    <div className="flex h-screen w-full">
      {/* Left Side - Welcome Message */}
      <div
        className="hidden relative md:flex flex-col justify-center items-start 
      w-1/2 bg-signupbg text-white p-8"
      >
        <div className="m-4 2xl:m-4 ">
          <div className="w-[90%] 2xl:w-[80%] absolute">
            <Image
              src={ImageRegistry.Loginscreen}
              alt="Asraq Logo"
              width={150}
              height={50}
              className="w-full h-full"
            />
          </div>
          <div className="mt-[12rem] md:mt-[7rem] xl:mt-[12rem] 2xl:mt-[14vw]">
            <h1 className="text-[1.5rem] md:text-[2rem] xl:text-[3rem] 2xl:text-[4vw] font-bold ">
              Start your
            </h1>
            <h1 className="text-[1.5rem] md:text-[2rem] xl:text-[4rem] 2xl:text-[3.5vw] font-medium mb-6">
              journey with us.
            </h1>
            <p className="text-[1rem] 2xl:text-[1.2vw] opacity-80 text-wrap tracking-wide leading-[2rem] ">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour.
            </p>
            <div className="mt-3 w-[27%] bg-gray-700 rounded-full relative 2xl:mt-[1vw]">
              <div className="h-2 bg-gray-100 rounded-full" style={{ width: '50%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-6 xl:px-[8rem]">
        {/* Logo */}
        <div className="w-[15rem] 2xl:w-[20vw] ">
          <Image
            src={ImageRegistry.AsraeLogo}
            alt="Asraq Logo"
            width={150}
            height={50}
            className="w-full h-full"
          />
        </div>
        
        {/* Conditional Rendering for Login or Email Verification */}
        {!showEmailverification ? (
          <>
            <h2 className="mt-6 text-[1.5rem] 2xl:text-[1.5vw] font-medium">
              Login Your <span className="font-bold text-[#061551]">Account</span>
            </h2>
            
            <div className="w-full 2xl:w-[50rem] mt-6">
              {/* Email Input Field */}
              <div className="mb-4">
                <InputField
                  placeholder="Email"
                  name="email"
                  type="email"
                  customClassName="bg-transparent border-2 border-gray-300 h-[4rem] 2xl:h-[4vw]"
                  lefticon={
                    <IoMailOutline className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
                  }
                />
              </div>
              
              {/* Password Input Field */}
              <div className="mb-4">
                <InputField
                  placeholder="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  customClassName="bg-transparent border-2 border-gray-300 h-[4rem] 2xl:h-[4vw]"
                  onButtonChange={handleButtonChange}
                  lefticon={
                    <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
                  }
                />
              </div>
              
              {/* Forgot Password Link */}
              <div
                onClick={handleForgotPassword}
                className="text-right text-[1rem] 2xl:text-[1.1vw] font-medium text-purple-600 mb-4 cursor-pointer"
              >
                Forget Password?
              </div>
              
              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700"
              >
                Login
              </button>
            </div>
          </>
        ) : (
          <div className="w-full 2xl:w-[50rem] ">
            {/* Email Verification Component */}
            <Emailverification />
            
            {/* Back to Login Button */}
            <button
              onClick={handleBackToLogin}
              className="mb-4 text-purple-600 font-medium underline cursor-pointer"
            >
              ← Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
