"use client";

import { useForm, Controller } from "react-hook-form";
import { useState, useRef } from "react";
// import { Button } from "@/components";

type TOtpForm = {
  otp: string;
};

export function OtpVerificationSection() {
  const { control, handleSubmit, setValue } = useForm<TOtpForm>();
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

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

  // Use mutation hook for Verify OTP API
  // const { onVerifyOtp } = useVerifyOTPMutation({
  //   onSuccessCallback: handleSuccessCallback,
  //   onErrorCallback: handleErrorCallback,
  // });

  // const onSubmit = (data: TOtpVerifyValues) => {
  //   // Call your API when form is submitted
  //   onVerifyOtp({
  //     email: activeEmail?.email || "",
  //     otp: data.otp,
  //   });
  // };
  const onSubmit = (data: TOtpForm) => {
    console.log("Submitted OTP:", data.otp);
    // API Call or any logic here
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
            className="border border-gray-400 w-10 h-10 2xl:w-[3vw] 2xl:h-[3vw] text-center text-lg rounded focus:outline-primary"
          />
        ))}
      </div>

      {/* Hidden field for react-hook-form integration */}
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
        <span className="text-customLightPurple underline cursor-pointer"> Click here to resend.</span>
      </div>

      {/* <Button customeclass="" type="submit" title="Verify OTP" /> */}
    </form>
  );
}
