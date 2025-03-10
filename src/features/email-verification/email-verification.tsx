"use client";

import { InputField, Button } from "@/components";
import { IoMailOutline } from "react-icons/io5";
import { useState } from "react";
import { CiLock } from "react-icons/ci";

/**
 * Email verification component handling user authentication steps:
 * 1. Email input for OTP request
 * 2. OTP verification
 * 3. Password reset
 */
export const Emailverification = () => {
  const [showOtpView, setShowOtpView] = useState(false);
  const [showComponentPassword] = useState(false);

  const [userEmail, setUserEmail] = useState<string>("");
  const [otpValue, setOtpValue] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmNewPassword, setConfirmNewPassword] = useState<string>("");

  /**
   * Handles OTP verification request by logging email to console.
   */
  const handleOtpVerification = () => {
    const body = { email: userEmail };
    console.log("OTP Request Sent:", body);
  };

  /**
   * Handles navigation back to the email input screen.
   */
  const handleBackEmail = () => {
    setShowOtpView(false);
  };

  /**
   * Updates OTP value from input field.
   * @param {string} value - The OTP inputted by the user.
   */
  const handleInputOtp = (value: string) => {
    setOtpValue(value);
  };

  /**
   * Handles OTP verification by logging email and OTP to console.
   */
  const handleVerifyOtp = () => {
    const body = { email: userEmail, otp: otpValue };
    console.log("OTP Verification Data:", body);
  };

  /**
   * Updates the user email state.
   * @param {string} value - The email inputted by the user.
   */
  const handleOnChangeEmail = (value: string) => {
    setUserEmail(value);
  };

  /**
   * Handles password reset process by validating the passwords and logging the request.
   */
  const handleCreateNewPassword = () => {
    if (newPassword !== confirmNewPassword) {
      alert("Passwords must match");
    } else {
      const body = {
        email: userEmail,
        newPassword: newPassword,
        passwordConfirm: confirmNewPassword,
      };
      console.log("Password Reset Data:", body);
    }
  };

  return (
    <div className="w-full 2xl:w-[50rem]">
      <div className="flex flex-col items-center justify-center w-full 2xl:w-[50rem] mt-6">
        <p className="text-[1rem] 2xl:text-[1vw]">
          {showOtpView
            ? "Please check your email id"
            : showComponentPassword
            ? "Create a new password"
            : "Please enter your Email-Id"}
        </p>
      </div>

      <div className="mt-4">
        {/* Email Input Field */}
        <InputField
          onChange={(e) => handleOnChangeEmail(e.target.value)}
          placeholder="Email"
          name="email"
          customClassName="bg-transparent border-2 border-gray-300 h-[4rem] 2xl:h-[4vw]"
          value={userEmail}
          disabled={showOtpView || showComponentPassword}
          lefticon={
            <IoMailOutline className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw] items-start" />
          }
        />

        {/* OTP Input Field */}
        {showOtpView ? (
          <InputField
            type="number"
            onChange={(e) => handleInputOtp(e.target.value)}
            placeholder="OTP"
            name="OTP"
            customClassName="bg-transparent border-2 border-gray-300 h-[4rem] 2xl:h-[4vw]"
          />
        ) : null}
      </div>
      
      {/* Password Reset Fields */}
      {showComponentPassword ? (
        <div className="mt-4">
          <InputField
            placeholder="Password"
            onChange={(e) => setNewPassword(e.target.value)}
            name="password"
            customClassName="bg-transparent border-2 border-gray-300 h-[4rem] 2xl:h-[4vw]"
            lefticon={
              <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
            }
          />
          <InputField
            placeholder="Confirm Password"
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            value={confirmNewPassword}
            name="confirmPassword"
            customClassName="bg-transparent border-2 border-gray-300 h-[4rem] 2xl:h-[4vw]"
            lefticon={
              <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
            }
          />
        </div>
      ) : null}
      
      {/* Action Buttons */}
      {showOtpView || showComponentPassword ? (
        <div className="flex justify-center gap-5 mt-6">
          {showComponentPassword ? null : (
            <Button customeclass="" title="Back" onClick={handleBackEmail} />
          )}
          <Button
            customeclass=""
            title={showComponentPassword ? "Create password" : "Verify OTP"}
            onClick={
              showComponentPassword ? handleCreateNewPassword : handleVerifyOtp
            }
          />
        </div>
      ) : (
        <div className="flex justify-center mt-6">
          <Button
            customeclass=""
            title="Next"
            onClick={handleOtpVerification}
          />
        </div>
      )}
    </div>
  );
};
