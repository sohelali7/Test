"use client";
import React from "react";

type TIconProps = {
  fill?: string;
  customSize?: string;
};

/**
 * ---------------------------------------------------------------------------
 * A custom Car-like icon with multiple paths for the design.
 */
export function WhiteCrossIcon({ customSize = "" }: TIconProps) {
  return (
    <svg
      width=""
      height=""
      viewBox="0 0 14 14"
      fill="none"
      className={customSize}
      xmlns="http://www.w3.org/2000/svg"
    >
  <path
      d="M12.9938 1.00531L1.00635 12.9928"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.9977 12.9999L1.00024 0.999939"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    </svg>
  );
}
