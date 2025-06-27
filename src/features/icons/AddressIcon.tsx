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
  stroke = "black",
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
        d="M13 8.50051C13 7.11924 11.8808 6 10.5005 6C9.11924 6 8 7.11924 8 8.50051C8 9.88076 9.11924 11 10.5005 11C11.8808 11 13 9.88076 13 8.50051Z"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.4995 19C9.30104 19 3 13.8984 3 8.56329C3 4.38664 6.3571 1 10.4995 1C14.6419 1 18 4.38664 18 8.56329C18 13.8984 11.698 19 10.4995 19Z"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
