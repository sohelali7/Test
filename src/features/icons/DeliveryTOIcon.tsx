import React from "react";

type TShoppingProps = {
  // width?: number | string;
  // height?: number | string;
  stroke?: string;
  customSize: string;
};

export const DeliverTOIcon: React.FC<TShoppingProps> = ({
  // width = 54,
  // height = 48,
//   stroke = "black",
  customSize = " h-full w-full",
}) => {
  return (
    <svg
      width={customSize}
      height={customSize}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="11"
        cy="11"
        r="9.61098"
        fill="#351A45"
        stroke="white"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.65903 14.3409L9.2517 9.2517L14.3409 7.65903L12.7483 12.7483L7.65903 14.3409Z"
        fill="white"
        fill-opacity="0.56"
        stroke="white"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
