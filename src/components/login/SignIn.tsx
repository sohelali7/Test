"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Image from "next/image";
import { IoMailOutline } from "react-icons/io5";
import { CiLock } from "react-icons/ci";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { InputField } from "../input-field";
import { ImageRegistry } from "@/constants";
import { useRouter } from "next/navigation";
import {
  ILoginUserResponseData,
  useAuthStore,
  useLoginMutation,
  useUserProfileQuery,
} from "@/services";
import { IApiError } from "@/utils";
import { Button } from "../button";
import { FormData } from "@/constants/login";

type Errors = Partial<Record<keyof FormData, string>>;
export function SignIn() {
  const router = useRouter();
  const { addNewSession, activeSession, updateActiveSession } = useAuthStore();
  // const searchParams = useSearchParams();

  // const userRole = searchParams && (searchParams.get("userRole") as string);

  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loginError, setLoginError] = useState<string | null>(null);
  const [hasRefetch, setHasRefetch] = useState<boolean>(false);
  const [loginApiError, setLoginApiError] = useState<IApiError>();

  // const [isModalOpen, setIsModalOpen] = useState(false);
  // const [modalType, setModalType] = useState<"success" | "error">("success");
  // const [modalMessage, setModalMessage] = useState("");

  const [showPassword, setShowPassword] = useState(false); // New state for showing password
  // Handles input change and clears previous errors
  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" })); // Clear field-specific errors on input change
    setLoginError(null); // Clear login error on any input change
  };
  // Validates and submits the login form
  const handleSubmit = (): void => {
    if (validateForm()) {
      submitLogin({
        email: formData.email,
        password: formData.password,
      });
    }
  };
  // Toggles password visibility
  const handleButtonChange = () => {
    setShowPassword(!showPassword);
  };
  // Form validation function
  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // Callback function for successful login
  const handleSuccessCallback = (data: ILoginUserResponseData) => {
    if (!hasRefetch) {
      // refetchUserProfile();
      setHasRefetch(true);
    }
    addNewSession({
      user: data.profileData,
      access_token: data?.data.access_token || "",
      refresh_token: data?.data.refresh_token || "",
    });
    toast.success("Login successful !", {
      position: "top-right",
    });
  };

  // Callback function for login failure
  const handleErrorCallback = (error: IApiError) => {
    setLoginApiError(error);
    if (error) {
      toast.error(error?.message, {
        position: "top-right",
      });
    }
  };

  const {
    // isPending,
    submitLogin,
  } = useLoginMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });
  const token = activeSession?.access_token as string;
  const { data } = useUserProfileQuery(token);

  useEffect(() => {
    if (data) {
      const user = data;
      updateActiveSession({
        user: user,
        refresh_token: activeSession?.refresh_token || "",
        access_token: activeSession?.access_token || "",
      });

      if (user.role === "user") {
        router.push("/customer/dashboard");
      } else if (user.role == "vendor") {
        router.push("/vendor/dashboard");
      } else if (user.role == "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  // Handles forgotten password redirection
  const handleForgotPassword = () => {
    router.push("./email-verification");
  };
  return (
    <div className="flex h-screen w-full">
      {/* Left Side - Image and marketing text */}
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
            <h1 className="text-[3rem] 2xl:text-[4vw] font-bold ">
              Start your
            </h1>
            <h1 className="text-[4rem] 2xl:text-[3vw] font-medium mb-6">
              journey with us.
            </h1>
            <p className="text-[1rem] 2xl:text-[1.2vw] opacity-80 text-wrap tracking-widest leading-[2rem] ">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div
        className="flex flex-col justify-center items-center w-full
       md:w-1/2 p-6 xl:px-[8rem]"
      >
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

        <h2 className="mt-6 text-[1.5rem] 2xl:text-[1.5vw] font-medium">
          Login Your <span className="font-bold text-[#061551]">Account</span>
        </h2>

        {/* Login Form */}
        <div className="w-full 2xl:w-[50rem]  mt-6">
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
                <IoMailOutline className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw] items-start" />
              }
            />
          </div>

          <div className="mb-4">
            <InputField
              placeholder="Password"
              name="password"
              type={showPassword ? "text" : "password"} // Toggle password visibility
              value={formData.password}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleInputChange("password", e.target.value)
              }
              error={errors.password}
              customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] border-2 border-gray-300"
              // value={formData.password}
              onButtonChange={handleButtonChange}
              lefticon={
                <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
              }
            />
          </div>
          {loginApiError?.error ? (
            <div className="mx-4 text text-[20px] text-red-700">
              {loginApiError.description}
            </div>
          ) : null}

          <div
            onClick={handleForgotPassword}
            className="text-right text-[1rem] 2xl:text-[1.1vw] font-medium text-purple-600 mb-4 cursor-pointer"
          >
            Forgot Password?
          </div>

          <Button
            customeclass=""
            // disabled={isPending || isLoading}
            title="Login"
            onClick={handleSubmit}
            variant="purple"
            widthClass="w-full"
          />
        </div>
      </div>
    </div>
  );
}
