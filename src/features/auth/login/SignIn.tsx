"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Image from "next/image";
import { IoMailOutline } from "react-icons/io5";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Custom Components
import { ImageRegistry } from "@/constants";
import { useRouter } from "next/navigation";

// Auth-related hooks and interfaces
import {
  ILoginUserResponseData,
  useAuthStore,
  useLoginMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { FormData } from "@/constants/login";
import { Button, InputField } from "@/components";
import { ForgetPassword } from "../forget-password";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { CiLock } from "react-icons/ci";

// Type for form errors
type Errors = Partial<Record<keyof FormData, string>>;

export function SignIn() {
  const router = useRouter();
  const { addNewSession } = useAuthStore();

  // State for form input values
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });

  // State for tracking validation errors
  const [errors, setErrors] = useState<Errors>({});
  const [loginError, setLoginError] = useState<string | null>(null);

  // State for login error from API
  const [loginApiError, setLoginApiError] = useState<IApiError>();
  const [userRole, setUserRole] = useState("");
  const [refresh, setRefresh] = useState<boolean>(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // State to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Handle input change and clear respective errors
  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setLoginError(null);
  };

  // Handle login button click
  const handleSubmit = (): void => {
    if (validateForm()) {
      submitLogin({
        email: formData.email,
        password: formData.password,
      });
    }
  };

  // Toggle password visibility
  // const handleButtonChange = () => {
  //   setShowPassword(!showPassword);
  // };

  // Validate form input values
  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // On successful login, store session and redirect
  const handleSuccessCallback = (data: ILoginUserResponseData) => {
    console.log("ILoginUserResponseData,data");
    addNewSession({
      user: data.data.user,
      access_token: data?.data.access_token || "",
      refresh_token: data?.data.refresh_token || "",
    });
    setUserRole(data?.data?.user?.role); // Store user role for redirection
    toast.success("Logged in successfully", {
      position: "top-right",
    });
    setRefresh(!refresh); // Retrigger useEffect
  };

  // On login failure, show error
  const handleErrorCallback = (error: IApiError) => {
    setLoginApiError(error);
    const response = error.response as { data?: { message?: string } };
    if (error) {
      const errMsg =
        response?.data?.message ||
        error?.message ||
        "Login failed. Please try again.";
      toast.error(errMsg);
    }
  };

  // Use mutation hook for login API
  const { submitLogin } = useLoginMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  // Redirect based on user role after login
  useEffect(() => {
    if (userRole === "user") {
      router.push("/customer/account");
    } else if (userRole === "vendor") {
      router.push("/vendor/dashboard");
    } else if (userRole === "admin") {
      router.push("/admin/dashboard");
    }
  }, [userRole, refresh, router]);

  return (
    <div className="flex h-screen w-full">
      {/* Left section with background image and marketing text */}
      <div className="hidden relative md:flex flex-col justify-center items-start w-1/2 bg-signupbg text-white p-8">
        <div className="m-4 2xl:m-4">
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
            <h1 className="text-[3rem] 2xl:text-[4vw] font-bold">Start your</h1>
            <h1 className="text-[4rem] 2xl:text-[3vw] font-medium mb-6">
              journey with us.
            </h1>
            <p className="text-[1rem] 2xl:text-[1.2vw] opacity-80 tracking-widest leading-[2rem]">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour.
            </p>
          </div>
          <div className="w-[200px] h-[10px] bg-[#2c1633] rounded-full overflow-hidden mt-4">
            <div className="h-full bg-gray-300" style={{ width: "40%" }}></div>
          </div>
        </div>
      </div>

      {/* Right section (Login or Forgot Password) */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-6 xl:px-[8rem]">
        <div className="w-[15rem] 2xl:w-[20vw]">
          <Image
            src={ImageRegistry.AsraeLogo}
            alt="Asraq Logo"
            width={150}
            height={50}
            className="w-full h-full"
          />
        </div>

        <h2 className="mt-6 text-[1.5rem] 2xl:text-[1.5vw] font-medium">
          Login Your <span className="font-bold text-[#061551]">Account</span>
        </h2>
        {showForgotPassword ? (
          <ForgetPassword goBack={() => setShowForgotPassword(false)} />
        ) : (
          <>
            <div className="w-full 2xl:w-[40rem] mt-6">
              {loginError && (
                <p className="text-red-500 text-center mt-4">{loginError}</p>
              )}
              <div className="mb-4">
                <InputField
                  placeholder="Email"
                  name="email"
                  value={formData.email}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("email", e.target.value)
                  }
                  error={errors.email}
                  customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] border-2 border-gray-300 "
                  lefticon={
                    <IoMailOutline className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
                  }
                />
              </div>

              <div className="mb-4 relative">
                <InputField
                  placeholder="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    handleInputChange("password", e.target.value)
                  }
                  error={errors.password}
                  customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] border-2 border-gray-300 pr-12"
                  lefticon={
                    <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
                  }
                />

                {/* Eye toggle icon on right */}
                <div
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    < AiOutlineEye
                      className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]"
                    />
                  ) : (
                    <AiOutlineEyeInvisible className="w-[1.5rem] h-[1.5rem]  2xl:w-[2vw] 2xl:h-[2vw]" />
                  )}
                </div>
              </div>
              {loginApiError?.error && (
                <div className="mx-4 text-[20px] text-red-700">
                  {loginApiError.description}
                </div>
              )}
              <div
                onClick={() => setShowForgotPassword(true)}
                className="text-right text-[1rem] 2xl:text-[1.1vw] font-medium text-purple-600 mb-4 cursor-pointer"
              >
                Forgot Password?
              </div>
              <Button
                customeclass=""
                title="Login"
                onClick={handleSubmit}
                variant="purple"
                widthClass="w-full"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
