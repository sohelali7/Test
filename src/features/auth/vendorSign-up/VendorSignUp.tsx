"use client";

import { JSX, useState } from "react";
import { Button, InputField } from "@/components";
import { IApiError } from "@/utils";
import {
  IRegisterResponse,
  IRegisterVendorRequestPayload,
  useVendorRegisterMutation,
} from "@/services";
import Link from "next/link";
import {
  AccountSetupForm,
  BankAccountDetailsForm,
  BusinessDetailsForm,
} from "./components";
import { toast } from "react-toastify";
import Image from "next/image";
import { ImageRegistry } from "@/constants";
import { useRouter } from "next/navigation";

export interface IAccountSetupForm {
  fullName: string;
  address: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
}

export interface IBusinessDetailsForm {
  businessName: string;
  businessEmail: string;
  businessAddress: string;
  registrationId: string;
  businessLicense: string;
  country: string;
  city: string;
}
export interface IBankAccountAccountDetail {
  accountNumber: string;
  iban: string;
  bankAddress: string;
  swiftCode: string;
  recipientName: string;
  agreeTermsAndCondition: boolean;
}

type Errors = Partial<Record<keyof IRegisterVendorRequestPayload, string>>;

export function VendorSignUp(): JSX.Element {
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [isCheckboxEnabled, setIsCheckboxEnabled] = useState<boolean>(false);
  const [formData, setFormData] = useState<IRegisterVendorRequestPayload>({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
    username: "",
    password: "",
    confirmPassword: "",
    accountNumber: "",
    iban: "",
    bankAddress: "",
    swiftCode: "",
    recipientName: "",
    businessName: "",
    businessEmail: "",
    businessAddress: "",
    registrationId: "",
    businessLicense: "",
    city: "",
    country: "",
    role: "vendor",
    agreeTermsAndCondition: isCheckboxEnabled,
  });

  const handleInputChange = <T extends keyof IRegisterVendorRequestPayload>(
    field: T,
    value: string | File | null
  ): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error if the value is not empty or null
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
      setStep((prev) => prev + 1);
    }
  };

  const handleSuccessCallback = (data: IRegisterResponse) => {
    toast.success(data.message);
    router.push(`/sign-in/vendor`);
  };

  const handleErrorCallback = (error: IApiError) => {
    console.log(error.message);
    toast.error(error.message);
    setStep(1);
  };

  const { isPending, onRegisterProfile } = useVendorRegisterMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const handleSubmit = (): void => {
    if (validateStep()) {
      const body: IRegisterVendorRequestPayload = {
        ...formData,
        agreeTermsAndCondition: isCheckboxEnabled,
      };
      console.log(body);
      onRegisterProfile(body);
    }
  };

  const validateStep = (): boolean => {
    const newErrors: Errors = {};

    if (step === 1) {
      if (!formData.email.trim()) newErrors.email = "Email is required.";
      if (!formData.fullName.trim())
        newErrors.fullName = "Full Name is required.";
      if (!formData.phoneNumber.trim())
        newErrors.phoneNumber = "Phone Number is required.";
      if (!formData.address.trim()) newErrors.address = "Address is required.";
      if (!formData.username.trim())
        newErrors.username = "Username is required.";
      if (!formData.password.trim())
        newErrors.password = "Password is required.";
      if (!formData.confirmPassword.trim()) {
        newErrors.confirmPassword = "Confirm Password is required.";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
      }
    } else if (step === 2) {
      if (!formData.businessName.trim())
        newErrors.businessName = "Business Name is required.";
      if (!formData.businessEmail.trim())
        newErrors.businessEmail = "Business Email is required.";
      if (!formData.businessAddress.trim())
        newErrors.businessAddress = "Business Address is required.";
      if (!formData.registrationId.trim())
        newErrors.registrationId = "Registration ID is required.";
      if (!formData.businessLicense.trim())
        newErrors.businessLicense = "Business License is required.";
      if (!formData.city.trim()) newErrors.city = "City is required.";
      if (!formData.country.trim()) newErrors.country = "Country is required.";
    } else if (step === 3) {
      if (!formData.accountNumber.trim())
        newErrors.accountNumber = "Account Number is required.";
      if (!formData.iban.trim()) newErrors.iban = "IBAN is required.";
      if (!formData.bankAddress.trim())
        newErrors.bankAddress = "Bank Address is required.";
      if (!formData.swiftCode.trim())
        newErrors.swiftCode = "SWIFT Code is required.";
      if (!formData.recipientName.trim())
        newErrors.recipientName = "Recipient Name is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const accountSetupForm: IAccountSetupForm = {
    fullName: formData.fullName,
    phoneNumber: formData.phoneNumber,
    username: formData.username,
    email: formData.email,
    address: formData.address,
    password: formData.password,
    confirmPassword: formData.confirmPassword,
  };

  const businessDetailsForm: IBusinessDetailsForm = {
    businessName: formData.businessName,
    businessEmail: formData.businessEmail,
    businessAddress: formData.businessAddress,
    registrationId: formData.registrationId,
    businessLicense: formData.businessLicense,
    country: formData.country,
    city: formData.city,
  };

  const bankAccountDetail: IBankAccountAccountDetail = {
    accountNumber: formData.accountNumber,
    iban: formData.iban,
    bankAddress: formData.bankAddress,
    swiftCode: formData.swiftCode,
    recipientName: formData.recipientName,
    agreeTermsAndCondition: formData.agreeTermsAndCondition ?? false,
  };

  return (
    <div className="flex h-[97vh] w-full">
      {/* Header */}
      <div className="hidden relative md:flex 2xl:h-[44vw] flex-col justify-center items-start w-1/2 bg-signupbg text-white p-8">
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
      {/* Form container */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 p-6 xl:px-[8rem]">
        <div className="flex flex-col items-center justify-center">
          <div className="w-[15rem] 2xl:w-[20vw]">
            <Image
              src={ImageRegistry.AsraeLogo}
              alt="Asraq Logo"
              width={300}
              height={150}
              className="w-full h-full"
            />
          </div>
          <h1 className="text-[1.5rem] 2xl:text-[2vw] font-semibold text-black ">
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
          <BusinessDetailsForm
            formData={businessDetailsForm}
            errors={errors}
            handleInputChange={handleInputChange}
          />
        )}
        {step === 3 && (
          <BankAccountDetailsForm
            formData={bankAccountDetail}
            errors={errors}
            handleInputChange={handleInputChange}
          />
        )}

        {/* Navigation buttons */}
        {step === 3 ? (
          <div className="flex flex-row 2xl:items-center gap-2 mt-6 2xl:mt-5 ">
            <InputField
              type="checkbox"
              name="agreeTermsAndCondition"
              customClassName="2xl:w-[1.5vw] 2xl:h-[1.5vw]"
              onChange={(e) => {
                setIsCheckboxEnabled(e.target.checked);
              }}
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
        ) : null}
        <div className="flex mt-2 w-[18rem] lg:w-[25rem] xl:w-full gap-4">
          {step < 3 ? (
            <div className="flex justify-between items-center w-full lg:w-[25rem] gap-4 ">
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
            </div>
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
                onClick={handleSubmit} // Uncomment when backend is ready
                disabled={!isCheckboxEnabled || isPending}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
