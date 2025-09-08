"use client";

import { JSX, useState, startTransition } from "react";
import Image from "next/image";
import { Button, InputField } from "@/components";
import { IApiError } from "@/utils";
import { IRegisterResponse, useUserRegisterMutation } from "@/services";
import Link from "next/link";
import { AccountSetupForm, OtpVerificationSection } from "./components";
import { toast } from "react-toastify";
import { ImageRegistry } from "@/constants";
import { IRegisterCleanerRequestPayload } from "@/services";
import { useRouter } from "next/navigation";

export interface IAccountSetupForm {
  fullName: string;
  email: string;
  phoneNumber?: string;
  address: string;
  password: string;
  confirmPassword: string;
}

type Errors = Partial<Record<keyof IRegisterCleanerRequestPayload, string>>;

export function CustomerSignUp(): JSX.Element {
  const router = useRouter();
  const [step, setStep] = useState<number>(2);
  const [errors, setErrors] = useState<Errors>({});
  const [isCheckboxEnabled, setIsCheckboxEnabled] = useState<boolean>(false);
  const [isOtpVerified, setIsOtpVerified] = useState<boolean>(false);
  const [formData, setFormData] = useState<IRegisterCleanerRequestPayload>({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = <T extends keyof IRegisterCleanerRequestPayload>(
    field: T,
    value: string | File | null
  ): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (
      (typeof value === "string" && value.trim() !== "") ||
      value instanceof File
    ) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handlePriv = () => {
    setStep((prev) => prev - 1);
  };

  const handleNext = () => {
    if (validateStep()) {
      onUserRegisterProfile({ ...formData }); // ✅ Only once during step 1
    }
  };
  const handleBack = () => {
    router.back();
  };

  const handleSubmit = (): void => {
    if (validateStep() && isOtpVerified && isCheckboxEnabled) {
      toast.success("Registration complete. Redirecting to login...");
      setTimeout(() => {
        startTransition(() => {
          router.push("/sign-in/user");
        });
      }, 300);
    }
  };

  const handleRegisterSuccessCallback = (data: IRegisterResponse) => {
    toast.success(data.message);
    setStep(2); // Only move forward after registration success
  };

  const handleRegisterErrorCallback = (error: IApiError) => {
    toast.error(error.message);
    setStep(1);
  };

  const { isPending: isLoading, onUserRegisterProfile } =
    useUserRegisterMutation({
      onSuccessCallback: handleRegisterSuccessCallback,
      onErrorCallback: handleRegisterErrorCallback,
    });

  const validateStep = (): boolean => {
    const newErrors: Errors = {};
    if (step === 1) {
      if (!formData.email.trim()) newErrors.email = "Email is required.";
      if (!formData.fullName.trim())
        newErrors.fullName = "Full Name is required.";
      if (!formData.address.trim()) newErrors.address = "Address is required.";
      if (!formData.phoneNumber?.trim())
        newErrors.phoneNumber = "Phone Number is required.";
      if (!formData.password?.trim())
        newErrors.password = "Password is required.";
      if (!formData.confirmPassword?.trim())
        newErrors.confirmPassword = "Confirm Password is required.";

      if (
        formData.password &&
        formData.confirmPassword &&
        formData.password !== formData.confirmPassword
      ) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const accountSetupForm: IAccountSetupForm = {
    fullName: formData.fullName,
    email: formData.email,
    phoneNumber: formData.phoneNumber ?? "",
    address: formData.address,
    password: formData.password ?? "",
    confirmPassword: formData.confirmPassword ?? "",
  };

  return (
    <div className="flex h-full md:h-[45rem] xl:h-[40rem] 2xl:h-[44vw] w-full">
      {/* Left Graphic Section */}
      <div className="hidden relative md:flex 2xl:h-[45vw] flex-col justify-center items-start w-1/2 bg-signupbg text-white p-8">
        <div className="m-4 2xl:m-4">
          <div className="w-[90%] 2xl:w-[80%] absolute opacity-20 -z-2">
            <Image
              src={ImageRegistry.AsraeLogo}
              alt="Asraq Logo"
              width={150}
              height={50}
              className="w-full h-full"
            />
          </div>
          <div className="mt-[12rem] md:mt-[7rem] xl:mt-[12rem] 2xl:mt-[14vw] relative">
            <h1 className="text-[3rem] 2xl:text-[4vw] font-bold">Start your</h1>
            <h1 className="text-[4rem] 2xl:text-[3vw] font-medium mb-6">
              journey with us.
            </h1>
            <p className="text-[1rem] 2xl:text-[1.2vw] opacity-80 tracking-widest leading-[2rem] 2xl:leading-[2vw]">
              Welcome to our online store, where shopping meets convenience.
              Discover the latest collections in fashion, electronics, home
              essentials, and much more — all delivered straight to your
              doorstep. Enjoy secure payments and fast shipping every time..
            </p>
          </div>
          <div className="w-[200px] h-[10px] bg-[#2c1633] rounded-full overflow-hidden mt-4">
            <div className="h-full bg-gray-300" style={{ width: "40%" }}></div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-6 xl:px-[8rem]">
        <div className="flex flex-col items-center justify-center">
          <div className="w-[12rem] 2xl:w-[20vw]">
            <Image
              src={ImageRegistry.AsraeLogo}
              alt="Asraq Logo"
              width={150}
              height={50}
              className="w-full h-full"
            />
          </div>
          <h1 className="text-[1.5rem] py-2 2xl:text-[2vw] font-semibold text-black">
            Sign Up
          </h1>
        </div>

        {step === 1 && (
          <AccountSetupForm
            formData={accountSetupForm}
            errors={errors}
            handleInputChange={handleInputChange}
          />
        )}

        {step === 2 && (
          <OtpVerificationSection
            formData={accountSetupForm}
            setIsOtpVerified={setIsOtpVerified}
          />
        )}

        {/* Action Buttons */}
        {step === 2 ? (
          <div className="flex flex-col gap-2 w-full mt-6">
            <div className="flex items-center gap-2">
              <InputField
                type="checkbox"
                name="agreeTermsAndCondition"
                customClassName="2xl:w-[1.5vw] 2xl:h-[1.5vw]"
                onChange={(e) => setIsCheckboxEnabled(e.target.checked)}
              />
              <div>
                <span> By signing, I agree to the </span>
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  className="text-[1rem] 2xl:text-[1.2vw]"
                >
                  <span className="text-[1rem] 2xl:text-[1vw] font-bold text-black ">
                    privacy policy
                  </span>
                </Link>
                <span> and </span>
                <Link
                  href="/terms-conditions"
                  target="_blank"
                  className="text-[1rem] 2xl:text-[1.2vw]"
                >
                  <span className="text-[1rem] 2xl:text-[1vw] font-bold text-black">
                    terms and conditions.
                  </span>
                </Link>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                customeclass="w-full"
                variant="purpleOutline"
                title="Back"
                onClick={handlePriv}
              />
              <Button
                customeclass="w-full"
                variant="purple"
                title="Submit"
                onClick={handleSubmit}
                disabled={!isCheckboxEnabled || !isOtpVerified || isLoading}
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center w-full md:w-[18rem] lg:w-[25rem] 2xl:w-[40vw] gap-4 ">
            <div className="flex gap-4 mt-4 w-full">
              <Button
                customeclass="w-full rounded-xl"
                variant="purpleOutline"
                title="Back"
                onClick={handleBack}
              />
            </div>
            <div className="flex gap-4 mt-4 w-full">
              <Button
                customeclass="w-full rounded-xl"
                variant="purple"
                disabled={isLoading}
                title="Next"
                onClick={handleNext}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
