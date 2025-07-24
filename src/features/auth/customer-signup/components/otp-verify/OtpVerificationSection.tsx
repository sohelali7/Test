"use client";

import { useForm, Controller } from "react-hook-form";
import { useState, useRef } from "react";
import { ICommonApiResponse, useVerifyOTPMutation } from "@/services";
import { toast } from "react-toastify";
import { IApiError } from "@/utils";
import { IAccountSetupForm } from "../../CustomerSignUp";
import { Button } from "@/components";

type TOtpForm = {
  otp: string;
};

interface AccountSetupFormProps {
  formData: IAccountSetupForm;
  setIsOtpVerified: (val: boolean) => void;
}

export function OtpVerificationSection({
  formData,
  setIsOtpVerified,
}: AccountSetupFormProps) {
  const { control, handleSubmit, setValue } = useForm<TOtpForm>();
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [otpDisable, setOtpDisable] = useState(false);

  const handleChange = (index: number, value: string) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    setValue("otp", updatedOtp.join(""));
  };

  const handleSuccessCallback = (data: ICommonApiResponse) => {
    toast.success(data?.message || "OTP verified successfully");
    setIsOtpVerified(true);
    setOtpDisable(true);
  };

  const handleErrorCallback = (error: IApiError) => {
    const response = error.response as { data?: { message?: string } };
    const errMsg =
      response?.data?.message ||
      error?.message ||
      "OTP verification failed. Please try again.";
    toast.error(errMsg);
  };

  const { onVerifyOtp } = useVerifyOTPMutation({
    onSuccessCallback: handleSuccessCallback,
    onErrorCallback: handleErrorCallback,
  });

  const onSubmit = (data: TOtpForm) => {
    if (data.otp.trim().length !== 6) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    const body = {
      email: formData?.email || "",
      otp: data.otp,
    };

    onVerifyOtp(body);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      if (otp[index] !== "") {
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
      setValue("otp", newOtp.join(""));
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-full 2xl:w-[40vw] 2xl:leading-[4vw]"
    >
      <div className="flex justify-start gap-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="border border-gray-400 w-10 h-10 2xl:w-[3vw] 2xl:h-[3vw] text-center text-lg rounded focus:outline-primary"
          />
        ))}
      </div>

      <Controller
        name="otp"
        control={control}
        rules={{
          required: "OTP is required",
          minLength: { value: 6, message: "OTP must be 6 digits" },
          maxLength: { value: 6, message: "OTP must be 6 digits" },
        }}
        render={({ field, fieldState }) => (
          <>
            <input type="hidden" {...field} value={otp.join("")} />
            {fieldState.error && (
              <p className="text-red-500 text-[1rem] 2xl:text-[1.2vw] mt-1">
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />

      <div className="text-[1rem] 2xl:text-[1.2vw]">
        <span>Haven&apos;t received the OTP?</span>{" "}
        <span className="text-customLightPurple underline cursor-pointer">
          Click here to resend.
        </span>
      </div>

      <Button
        title="Verify OTP"
        type="submit"
        variant="purple"
        disabled={otpDisable}
        customeclass="bg-primary text-white py-2 px-4 rounded mt-2 w-fit"
      />
    </form>
  );
}
