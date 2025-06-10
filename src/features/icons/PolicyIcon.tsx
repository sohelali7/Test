import React from "react";

type TPolicyIconProps = {
  // width?: number;
  // height?: number;
  stroke?: string;
  customSize?:string
};

/**
 * Shield Check Icon Component
 * A shield-shaped icon with a checkmark inside.
 */
export function PolicyIcon({
  customSize="",
  // width = 5
  // height = 50,
  stroke = "black"
}: TPolicyIconProps) {
  return (
    <svg
      width=""
      height=""
      viewBox="0 0 40 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize}
    >
      <g clipPath="url(#clip0_153_2862)">
        <path
          d="M20.0001 47.1523C20.0001 47.1523 38.967 41.8543 38.967 26.1722V4.13245C27.6292 5.6159 20.0001 0.953644 20.0001 0.953644C20.0001 0.953644 12.4769 5.50994 1.0332 4.13245V26.1722C1.13916 41.9603 20.0001 47.1523 20.0001 47.1523Z"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
        />
        <path
          d="M10.8867 25.9603L19.3635 33.3775L32.6086 14.3046"
          stroke={stroke}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_153_2862">
          <rect
            width={39.4172}
            height={48}
            fill="white"
            transform="translate(0.291016)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
