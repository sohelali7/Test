import React from "react";

type TUserIconProps = {
  width?: number;
  height?: number;
  stroke?: string;
  customSize?: string;
  fill?: string;
};

/**
 * ---------------------------------------------------------------------------
 * A user icon with two main paths for the head and shoulders.
 */
export function AddressIcon({
  // width = 20,
  // height = 20,
  stroke = "#000",
  customSize = "",
}: TUserIconProps) {
  return (
    <svg
      width=""
      height=""
      fill="none"
      viewBox="0 0 16 20"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11 8.50051C11 7.11924 9.88076 6 8.50051 6C7.11924 6 6 7.11924 6 8.50051C6 9.88076 7.11924 11 8.50051 11C9.88076 11 11 9.88076 11 8.50051Z"
        stroke={stroke}
        strokeOpacity={0.7}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.49951 19C7.30104 19 1 13.8984 1 8.56329C1 4.38664 4.3571 1 8.49951 1C12.6419 1 16 4.38664 16 8.56329C16 13.8984 9.69799 19 8.49951 19Z"
        stroke={stroke}
        strokeOpacity={0.7}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
