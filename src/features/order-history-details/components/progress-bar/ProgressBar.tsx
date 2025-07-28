"use client";

import { TgetOrderDetailResponseData } from "@/services";
import { BiCheckCircle } from "react-icons/bi";

const steps = [
  { id: 1, label: "Order received" },
  { id: 2, label: "Processing" },
  { id: 3, label: "On the way" },
  { id: 4, label: "Delivered" },
];

interface CustomerDetailsProps {
  data: TgetOrderDetailResponseData;
}

export function ProgressBar({ data }: CustomerDetailsProps) {
  const getCurrentStep = (status: string): number => {
    switch (status) {
      case "PENDING":
        return 1;
      case "PROCESSING":
        return 2;
      case "ON_THE_WAY":
        return 3;
      case "COMPLETED":
        return 4;
      default:
        return 0; 
    }
  };

  const currentStep = getCurrentStep(data.orderStatus);

  return (
    <div className="w-full flex flex-col items-center md:p-4 py-4">
      <div className="w-full flex items-center justify-between">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="relative flex flex-col items-center text-center w-full"
          >
            {/* Progress Bar */}
            {index > 0 && (
              <div
                className={`absolute top-[40%] md:top-[25%] 2xl:top-[30%] left-0 -translate-x-1/2 h-[4px] w-[62%] md:w-[72%] xl:w-[82%] 2xl:w-[85%] ${
                  step.id <= currentStep ? "bg-limeGreen" : "bg-cream"
                } transition-all`}
              />
            )}

            {/* Step Circle */}
            <div
              className={`w-8 h-8 md:w-10 md:h-10 2xl:w-[2.5vw] 2xl:h-[2.5vw] flex items-center justify-center rounded-full ${
                step.id <= currentStep
                  ? "bg-limeGreen text-white"
                  : "border-2 border-dotted border-cream "
              } transition-all`}
            >
              {step.id < currentStep ? (
                <BiCheckCircle className="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
              ) : (
                <span className="font-semibold text-[1.1rem] 2xl:text-[1.3vw]">{`${step.id}`}</span>
              )}
            </div>
            {/* Step Label */}
            <p
              className={`mt-2 text-[1.1rem] 2xl:text-[1.3vw] hidden md:block ${
                step.id <= currentStep
                  ? "text-limeGreen md:font-semibold"
                  : "text-black text-sm "
              } transition-all`}
            >
              {step.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
