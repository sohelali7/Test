"use client";

import { InputField, Button } from "@/components";
import { IoEyeSharp, IoMailOutline } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
// import {
//   IForgetPasswordResponse,
//   useCreatePasswordMutation,
//   useForgetPasswordMutation,
//   useVerifyOtpMutation,
// } from "@/services";
// import { IApiError } from "@/utils";
// import { useRouter } from "next/navigation";

export const Emailverification = () => {
  // const router = useRouter();
  const [showOtpView, setShowOtpView] = useState(false);
  const [showComponentPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [otpValue, setOtpValue] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmNewPassword, setConfirmNewPassword] = useState<string>("");

  const handleOtpVerification = () => {
    const body = { email: userEmail };
    // onForgetPassword(body);
    console.log("first", body);
  };

  const handleBackEmail = () => {
    setShowOtpView(false);
  };

  const handleInputOtp = (value: string) => {
    setOtpValue(value);
  };

  const handleVerifyOtp = () => {
    const body = { email: userEmail, otp: otpValue };
    console.log(">>>>>>>>>>>", body);
    // onVerifyOtp(body);
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleOnChangeEmail = (value: string) => {
    setUserEmail(value);
  };

  const handleCreateNewPassword = () => {
    if (newPassword !== confirmNewPassword) {
      alert("Please password must be match");
    } else {
      const body = {
        email: userEmail,
        newPassword: newPassword,
        passwordConfirm: confirmNewPassword,
      };
      // onCreatePassword(body);
      console.log("....", body);
    }
  };

  // const handleForgetSuccessCallback = (data: IForgetPasswordResponse) => {
  //   console.log(data);
  //   setShowOtpView(true);
  // };

  // const handleForgetErrorCallback = (error: IApiError) => {
  //   console.log(error);
  // };

  // const { isPending: forgetPending, onForgetPassword } =
  //   useForgetPasswordMutation({
  //     onSuccessCallback: handleForgetSuccessCallback,
  //     onErrorCallback: handleForgetErrorCallback,
  //   });

  // const handleVerifySuccessCallback = (data: IForgetPasswordResponse) => {
  //   console.log(data);
  //   setShowOtpView(false);
  //   setShowComponentPassword(true);
  // };

  // const handleVerifyErrorCallback = (error: IApiError) => {
  //   console.log(error);
  // };

  // const { isPending: verifyPending, onVerifyOtp } = useVerifyOtpMutation({
  //   onSuccessCallback: handleVerifySuccessCallback,
  //   onErrorCallback: handleVerifyErrorCallback,
  // });

  // const handleCreatePasswordSuccessCallback = (
  //   data: IForgetPasswordResponse
  // ) => {
  //   console.log(data);
  //   router.push("/sign-in");
  // };

  // const handleCreatePasswordErrorCallback = (error: IApiError) => {
  //   console.log(error);
  // };

  // const { isPending: createPasswordPending, onCreatePassword } =
  //   useCreatePasswordMutation({
  //     onSuccessCallback: handleCreatePasswordSuccessCallback,
  //     onErrorCallback: handleCreatePasswordErrorCallback,
  //   });

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-between gap-[6vw] bg-goldenlite pt-[2vw] relative overflow-hidden">
      <div className="bg-goldenlite border border-black w-[90%] md:max-w-xl p-6">
        <div className="flex flex-col items-center justify-center">
          <p className="text-[1rem] 2xl:text-[1vw]">
            {showOtpView
              ? "Please check your email id"
              : showComponentPassword
              ? "Create a new password"
              : "Please enter your Email-Id"}
          </p>
        </div>

        <div className="mt-4">
          <InputField
            onChange={(e) => handleOnChangeEmail(e.target.value)}
            placeholder="Email"
            name="email"
            customClassName="bg-transparent border-1 border-[#656565]"
            value={userEmail}
            disabled={showOtpView || showComponentPassword}
            lefticon={
              <IoMailOutline className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw] items-start" />
            }
          />

          {showOtpView ? (
            <InputField
              type="number"
              onChange={(e) => handleInputOtp(e.target.value)}
              placeholder="OTP"
              name="OTP"
              customClassName="bg-transparent border-1 border-[#656565]"
              // value={formData.email}
            />
          ) : null}
        </div>
        {showComponentPassword ? (
          <div className="mt-4">
            <InputField
              placeholder="Password"
              name="password"
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              type={showPassword ? "text" : "password"}
              customClassName="bg-transparent border-1 border-[#656565]"
              righticon={
                <span
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                >
                  {showPassword ? (
                    <IoEyeSharp size={24} />
                  ) : (
                    <FaEyeSlash size={24} />
                  )}
                </span>
              }
            />
            <InputField
              placeholder="Confirm Password"
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              value={confirmNewPassword}
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              customClassName="bg-transparent border-1 border-[#656565]"
              righticon={
                <span
                  onClick={toggleConfirmPasswordVisibility}
                  className="cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <IoEyeSharp size={24} />
                  ) : (
                    <FaEyeSlash size={24} />
                  )}
                </span>
              }
            />
          </div>
        ) : null}
        {showOtpView || showComponentPassword ? (
          <div className="flex justify-center gap-5 mt-6">
            {showComponentPassword ? null : (
              <Button customeclass="" title="Back" onClick={handleBackEmail} />
            )}
            <Button
              customeclass=""
              // disabled={verifyPending || createPasswordPending}
              title={showComponentPassword ? "Create password" : "Verify OTP"}
              onClick={
                showComponentPassword
                  ? handleCreateNewPassword
                  : handleVerifyOtp
              }
            />
          </div>
        ) : (
          <div className="flex justify-center mt-6">
            <Button
              customeclass=""
              title="Next"
              // disabled={forgetPending}
              onClick={handleOtpVerification}
            />
          </div>
        )}
      </div>
    </div>
  );
};
