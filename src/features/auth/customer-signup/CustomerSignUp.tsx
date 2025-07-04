"use client";

import { JSX, useState } from "react";
import Image from "next/image";
import { Button, InputField } from "@/components";
import { IApiError } from "@/utils";
import {
  IRegisterResponse,
  IRegisterVendorRequestPayload,
  useUserRegisterMutation,
} from "@/services";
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
}

type Errors = Partial<Record<keyof IRegisterVendorRequestPayload, string>>;

export function CustomerSignUp(): JSX.Element {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [isCheckboxEnabled, setIsCheckboxEnabled] = useState<boolean>(false);
  const [isOtpVerified, setIsOtpVerified] = useState<boolean>(false);
  const [generatedOtp, setOtp] = useState<string>("");

  const [formData, setFormData] = useState<IRegisterCleanerRequestPayload>({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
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

  const generateOtp = (length: number = 6): string => {
    let otp = "";
    for (let i = 0; i < length; i++) {
      otp += Math.floor(Math.random() * 10);
    }
    return otp;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step === 1) {
        const generated = generateOtp();
        setOtp(generated);
        alert(`OTP sent to your email: ${generated}`);
        console.log("Generated OTP:", generated);
      }
      setStep((prev) => prev + 1);
    }
  };

  const handleSuccessCallback = (data: IRegisterResponse) => {
    toast.success(data.message);
    router.push("/sign-in");
  };

  const handleErrorCallback = (error: IApiError) => {
    toast.error(error.message);
    setStep(1);
  };

  const { isPending, onUserRegisterProfile } = useUserRegisterMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const handleSubmit = (): void => {
    if (validateStep() && isOtpVerified) {
      const body: IRegisterCleanerRequestPayload = {
        ...formData,
      };
      onUserRegisterProfile(body);
    } else if (!isOtpVerified) {
      toast.error("Please verify OTP before submitting.");
    }
  };

  const validateStep = (): boolean => {
    const newErrors: Errors = {};
    if (step === 1) {
      if (!formData.email.trim()) newErrors.email = "Email is required.";
      if (!formData.fullName.trim())
        newErrors.fullName = "Full Name is required.";
      if (!formData.address.trim()) newErrors.address = "Address is required.";
      if (!formData.phoneNumber || !formData.phoneNumber.trim()) {
        newErrors.phoneNumber = "Phone Number is required.";
      } else if (
        formData.phoneNumber.trim().length < 7 ||
        formData.phoneNumber.trim().length > 15
      ) {
        newErrors.phoneNumber = "Phone Number must be between 7 to 15 digits.";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const accountSetupForm: IAccountSetupForm = {
    fullName: formData.fullName,
    email: formData.email,
    phoneNumber: formData.phoneNumber,
    address: formData.address,
  };

  return (
    <div className="flex h-[97vh] w-full">
      {/* Header */}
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

      {/* Form container */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-6 xl:px-[8rem]">
        <div className="flex flex-col items-center justify-center">
          <div className="w-[15rem] 2xl:w-[20vw]">
            <Image
              src={ImageRegistry.AsraeLogo}
              alt="Asraq Logo"
              width={150}
              height={50}
              className="w-full h-full"
            />
          </div>
          <h1 className="text-[1.5rem] py-4 2xl:text-[2vw] font-semibold text-black ">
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
            otp={generatedOtp}
            setIsOtpVerified={setIsOtpVerified}
          />
        )}

        {step === 2 ? (
          <div className="flex flex-row 2xl:items-center gap-2 mt-6 2xl:mt-5 ">
            <InputField
              type="checkbox"
              name="agreeTermsAndCondition"
              customClassName="2xl:w-[1.5vw] 2xl:h-[1.5vw]"
              onChange={(e) => {
                setIsCheckboxEnabled(e.target.checked);
              }}
            />
            <Link
              href="/terms-condition"
              target="_blank"
              className="text-[1rem] 2xl:text-[1.2vw] "
            >
              By signing, I agree to the privacy policy and terms and
              conditions.
            </Link>
          </div>
        ) : null}

        <div className="flex mt-2 w-[18rem] lg:w-[25rem] xl:w-full gap-4">
          {step < 2 ? (
            <>
              {step > 1 && (
                <Button
                  customeclass="w-full "
                  variant="purpleOutline"
                  title="Back"
                  onClick={handlePriv}
                />
              )}
              <Button
                customeclass="w-full rounded-xl "
                variant="purple"
                title="Next"
                onClick={handleNext}
              />
            </>
          ) : (
            <>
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
                disabled={!isCheckboxEnabled || !isOtpVerified || isPending}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
