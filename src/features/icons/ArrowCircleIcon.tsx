import React from "react";

type TArrowCircleIconProps = {
  stroke?: string;
   customSize?: string;
};

/**
 * A circular arrow icon component.
 */
export function ArrowCircleIcon({
  stroke = "#AF5AD0",
  customSize=""
}: TArrowCircleIconProps) {
  return (
    <svg
      fill="none"
      height=""
      viewBox="0 0 20 20"
      width=""
      className={customSize}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 19.25C15.108 19.25 19.25 15.109 19.25 10C19.25 4.892 15.108 0.75 10 0.75C4.892 0.75 0.75 4.892 0.75 10C0.75 15.109 4.892 19.25 10 19.25Z"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.55762 13.4717L12.0436 10.0007L8.55762 6.52968"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
