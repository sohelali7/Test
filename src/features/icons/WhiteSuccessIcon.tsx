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
export function WhiteSuccessIcon({ customSize = "" }: TIconProps) {
  return (
    <svg
      width=""
      height=""
      viewBox="0 0 12 9"
      fill="none"
      className={customSize}
      xmlns="http://www.w3.org/2000/svg"
    >
     <path
      d="M1.58594 4.33331L4.75127 7.49731L11.0793 1.16931"
      stroke="white"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    </svg>
  );
}
