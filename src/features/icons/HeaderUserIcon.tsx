import React from "react";

type TUserIconProps = {
  width?: number;
  height?: number;
  stroke?: string;
  customSize?: string;
};

/**
 * ---------------------------------------------------------------------------
 * A user icon with two main paths for the head and shoulders.
 */
export function HeaderUserIcon({
  // width = 20,
  // height = 20,
  // stroke = "#ffff",
  customSize = "",
}: TUserIconProps) {
  return (
    <svg
      // width={22}
      // height={28}
      viewBox="0 0 22 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0007 18.6425C5.6065 18.6425 1 19.4581 1 22.7244C1 25.9906 5.57728 26.8354 11.0007 26.8354C16.3949 26.8354 21 26.0185 21 22.7536C21 19.4887 16.4241 18.6425 11.0007 18.6425Z"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0007 13.9839C14.5406 13.9839 17.4097 11.1134 17.4097 7.57354C17.4097 4.03365 14.5406 1.16455 11.0007 1.16455C7.4608 1.16455 4.59037 4.03365 4.59037 7.57354C4.57841 11.1015 7.42892 13.9719 10.9555 13.9839H11.0007Z"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
