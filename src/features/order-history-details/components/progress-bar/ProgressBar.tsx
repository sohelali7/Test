"use client";

import { useState } from "react";
import { BiCheckCircle } from "react-icons/bi";

const steps = [
  { id: 1, label: "Order received" },
  { id: 2, label: "Processing" },
  { id: 3, label: "On the way" },
  { id: 4, label: "Delivered" },
];

export function ProgressBar() {
  const [currentStep] = useState(3);
  return (
    <div className="w-full flex flex-col items-center p-4">
      <div className="w-full flex items-center justify-between">
      {steps.map((step, index) => (
  <div
    key={step.id}
    className="relative flex flex-col items-center text-center w-full"
  >
    {/* Progress Bar */}
    {index > 0 && (
      <div
        className={`absolute top-[25%] left-0 -translate-x-1/2 h-[4px] w-[83%] ${
          step.id <= currentStep ? "bg-green-500" : "bg-gray-300"
        } transition-all`}
      />
    )}
    {/* Step Circle */}
    <div
      className={`w-10 h-10 flex items-center justify-center rounded-full ${
        step.id <= currentStep
          ? "bg-green-500 text-white"
          : "border-2 border-gray-400 text-gray-400"
      } transition-all`}
    >
      {step.id < currentStep ? (
        <BiCheckCircle size={20} />
      ) : (
        <span className="font-semibold">{`${step.id}`}</span>
      )}
    </div>
    {/* Step Label */}
    <p
      className={`mt-2 ${
        step.id <= currentStep
          ? "text-green-600 font-semibold"
          : "text-gray-400"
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
