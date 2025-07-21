"use client";
import { useState } from "react";
import { StepOne, StepSecond, StepThird } from "./components"; // Import StepThird also
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * ForgetPassword Component
 *
 * A multi-step form component used for password reset functionality.
 *
 * Step 1: Enter email.
 * Step 2: Enter OTP.
 * Step 3: Reset password.
 *
 * This component uses React state to handle step transitions.
 */
interface ForgetPasswordPageProps {
  goBack: () => void;
  userRole: string;
}
export function ForgetPassword({ goBack, userRole }: ForgetPasswordPageProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // Now 3 steps

  //handle page for navigate
  const handleNextStep = () => setStep((prev) => (prev + 1) as 1 | 2 | 3);
  const handlePrevStep = () => setStep((prev) => (prev - 1) as 1 | 2 | 3); // Add this

  return (
    <>
      <div className="w-full 2xl:w-[50rem] mt-6">
        {step === 1 && <StepOne onNext={handleNextStep} goBack={goBack} />}
        {step === 2 && (
          <StepSecond onNext={handleNextStep} onPrev={handlePrevStep} />
        )}
        {step === 3 && (
          <StepThird onPrev={handlePrevStep} userRole={userRole} />
        )}
      </div>
      <ToastContainer />
    </>
  );
}
