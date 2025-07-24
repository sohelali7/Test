"use client";
import { Button } from "@/components";
import { useEmailStore, useVerifyOTPMutation } from "@/services";
import { toast } from "react-toastify";
// import OTPInput,{ResendOTP} from "otp-input-react";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import OTPInput from "otp-input-react";
import { useState } from "react";

// Props for navigation between steps
interface StepThreeProps {
  onPrev: () => void;
  onNext: () => void;
}

// StepSecond Component: OTP verification screen
export function StepSecond({ onNext, onPrev }: StepThreeProps) {
  // Get the active email from the global store
  const { activeEmail } = useEmailStore();

  // Local state to store OTP value
  const [otp, setOtp] = useState("");

  // Local state for validation error message
  const [error, setError] = useState("");

  // Custom mutation hook for OTP verification with success/error callbacks
  const { onVerifyOtp } = useVerifyOTPMutation({
    onSuccessCallback: (data) => {
      // Show success toast and go to the next step after a delay
      toast.success(data?.message || "OTP verified successfully");
      setTimeout(() => onNext(), 1000);
    },
    onErrorCallback: () => {
      // Show error toast on failure
      toast.error("OTP verification failed");
    },
  });

  // Handle submit button click
  const handleOnSubmit = () => {
    // Validate OTP length (must be 6 digits)
    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    // Clear error if OTP is valid and call API
    setError("");
    onVerifyOtp({
      email: activeEmail?.email || "",
      otp,
    });
  };

  // Handle OTP input change
  const handleChangeOpt = (val: string) => {
    setOtp(val);
    // Clear error message while user is typing
    if (error) setError("");
  };

  return (
    <section className="flex flex-col gap-4 2xl:gap-[1vw] justify-center items-center">
      {/* OTP input component */}
      <div className="flex flex-col gap-2 2xl:gap-[0.5vw] w-full lg:w-[25em] 2xl:w-[30vw] justify-center ">
        <OTPInput
          value={otp}
          onChange={handleChangeOpt}
          autoFocus
          OTPLength={6}
          otpType="number"
          
          inputStyles={{
            width: "3rem",
            height: "3.5rem",
            fontSize: "1.25rem",
            border: "1px solid gray",
            borderRadius: "8px",
          }}
        />

        {/* Show validation error if exists */}
        {error && (
          <p className="text-red-500 text-sm 2xl:text-[1.2vw] mt-2">{error}</p>
        )}
    
      {/* Buttons for Cancel and Verify */}
      <div className="flex gap-4 mt-4">
        {/* Cancel button to go back to the previous step */}
        <Button
          customeclass=""
          type="button"
          onClick={onPrev}
          title="Cancel"
          variant="purpleOutline"
          className="border border-primary px-4 py-2 rounded-md text-primary"
        />

        {/* Submit button to verify OTP */}
        <Button
          customeclass=""
          type="submit"
          title="Verify OTP"
          onClick={handleOnSubmit}
          variant="purple"
        />
      </div>
        </div>
    </section>
  );
}
