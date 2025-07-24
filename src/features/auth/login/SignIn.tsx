"use client";

import { ChangeEvent, useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { ImageRegistry } from "@/constants";
import { useRouter } from "next/navigation";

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
import { EmailIcon } from "@/features/icons";
import Link from "next/link";

type Errors = Partial<Record<keyof FormData, string>>;
export interface ISignUpProps {
  role: string;
}

export function SignIn({ role }: ISignUpProps) {
  const router = useRouter();
  const { addNewSession } = useAuthStore();

  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginApiError, setLoginApiError] = useState<IApiError>();
  const [refresh, setRefresh] = useState<boolean>(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // const [selectRole, setSelectRole] = useState<string>(role);

  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setLoginError(null);
  };

  const handleSubmit = (): void => {
    if (validateForm()) {
      submitLogin({
        email: formData.email,
        password: formData.password,
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.email) newErrors.email = "Email is required.";
    if (!formData.password) newErrors.password = "Password is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSuccessCallback = (data: ILoginUserResponseData) => {
    addNewSession({
      user: data.data.user,
      access_token: data?.data.access_token || "",
      refresh_token: data?.data.refresh_token || "",
    });

    const role = data?.data?.user?.role;

    toast.success("Logged in successfully", {
      position: "top-right",
      autoClose: 2000,
    });

    // Direct Navigate for Fast Experience
    if (role === "user") {
      router.replace("/");
    } else if (role === "vendor") {
      router.replace("/vendor/dashboard");
    } else if (role === "admin") {
      router.replace("/admin/dashboard");
    }

    setRefresh(!refresh); // Keep this if other useEffect depend on it
  };

  const handleErrorCallback = (error: IApiError) => {
    setLoginApiError(error);
    const response = error.response as { data?: { message?: string } };
    const errMsg =
      response?.data?.message ||
      error?.message ||
      "Login failed. Please try again.";
    toast.error(errMsg);
  };

  const { submitLogin, isPending: isLoading } = useLoginMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });
  // const handleNavigateSignup = () => {
  //   router.push("./sign-up/vendor");
  // };

  const nextRole = role === "customer" ? "vendor" : "customer";

  const handleSwitchRole = () => {
    router.push(`/sign-in/${nextRole}`);
  };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="flex h-[97vh] w-full">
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

      <div className=" relative w-full md:w-1/2 ">
        <div className="flex justify-end right-4 top-[2rem] absolute ">
          <Button
            customeclass=""
            title={`Login as ${nextRole}`}
            variant="purpleOutline"
            onClick={handleSwitchRole}
            widthClass="w-[10rem] 2xl:w-[13vw]"
          />
        </div>
        <div
          className="flex flex-col justify-center items-center w-full pt-[5rem] 2xl:pt-[5vw]  
        p-4 xl:px-[8rem]"
        >
          <div className="w-[12rem] 2xl:w-[18vw]">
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
            <ForgetPassword userRole={role} goBack={() => setShowForgotPassword(false)} />
          ) : (
            <>
              <div className="w-full 2xl:w-[30vw] mt-6">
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
                    customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw] 
                  border-2 border-gray-300 rounded-xl 2xl:text-[1.3vw] "
                    lefticon={
                      <EmailIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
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
                    onKeyDown={handleKeyDown}
                    error={errors.password}
                    customClassName="bg-transparent border-1 border-[#656565] h-[4rem] 2xl:h-[4vw]
                   border-2 border-gray-300 pr-12 rounded-xl 2xl:text-[1.3vw] "
                    lefticon={
                      <CiLock className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[1.5vw]" />
                    }
                  />

                  <div
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <AiOutlineEye className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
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
                <div className="flex flex-col justify-center items-start">
                  <div
                    className=" flex flex-row text-start  text-[1rem] 2xl:text-[1.1vw] font-medium
                   text-signuptext mb-4 cursor-pointer"
                  >
                    <span>New here? </span>
                    {""}
                    <p className="underline ">
                      <Link
                        href={
                          role === "customer"
                            ? "/sign-up/customer"
                            : "/sign-up/vendor"
                        }
                        className="font-bold pl-1 italic"
                      >
                        Create your account now!
                      </Link>
                    </p>
                  </div>
                  <div
                    onClick={() => setShowForgotPassword(true)}
                    className="text-start text-[1rem] 2xl:text-[1.1vw] font-medium text-customLightPurple mb-4 cursor-pointer"
                  >
                    Forgot Password?
                  </div>
                </div>
                <Button
                  customeclass=""
                  title="Login"
                  disabled={isLoading}
                  onClick={handleSubmit}
                  variant="purple"
                  widthClass="w-full"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
