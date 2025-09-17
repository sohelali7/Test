import React from "react";

type TUserIconProps = {
  stroke?: string;
  customSize?: string; 
};

/**
 * ---------------------------------------------------------------------------
 * A user icon with two main paths for the head and shoulders.
 */
export function UserIcon({
  stroke = "#000",
  customSize = "w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw]",
}: TUserIconProps) {
  return (
    <svg
      viewBox="0 0 24 24" 
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize} 
    >
      {/* shoulders */}
      <path
        d="M12 14C8.13 14 5 17.13 5 21H19C19 17.13 15.87 14 12 14Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* head */}
      <path
        d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
