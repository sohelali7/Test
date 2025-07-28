import React from "react";

type TUserIconProps = {
  //width?: number;
  //height?: number;
  stroke?: string;
  customSize?: string;
};

/**
 * ---------------------------------------------------------------------------
 * A user icon with two main paths for the head and shoulders.
 */
export function UserIcon({
  // width = 20,
  // height = 20,
  // stroke = "#ffff",
  customSize = "",
}: TUserIconProps) {
  return (
    <svg
      width=""
      height=""
      viewBox="0 0 16 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize}
     
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0006 18.6426C5.60647 18.6426 0.999969 19.4581 0.999969 22.7244C0.999969 25.9907 5.57725 26.8355 11.0006 26.8355C16.3948 26.8355 21 26.0186 21 22.7536C21 19.4887 16.424 18.6426 11.0006 18.6426Z"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.0006 13.9839C14.5405 13.9839 17.4096 11.1134 17.4096 7.57354C17.4096 4.03365 14.5405 1.16455 11.0006 1.16455C7.46074 1.16455 4.59031 4.03365 4.59031 7.57354C4.57835 11.1015 7.42886 13.9719 10.9555 13.9839H11.0006Z"
        stroke="white"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
