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
export function PolygonIcon({ customSize = ""}: TIconProps) {
  return (
    <svg
      width="" 
      height=""
      viewBox="0 0 8 7"
      fill="none"
      className={customSize}
      xmlns="http://www.w3.org/2000/svg"
    >
    <path
      d="M4.86603 6.5C4.48113 7.16667 3.51887 7.16667 3.13397 6.5L0.535899 2C0.150999 1.33333 0.632124 0.5 1.40192 0.5L6.59808 0.500001C7.36788 0.500001 7.849 1.33333 7.4641 2L4.86603 6.5Z"
      fill="#C4C4C4"
    />
    </svg>
  );
}