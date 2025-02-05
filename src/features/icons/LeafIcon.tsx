import React from "react";

type TCustomIconProps = {
  width?: number;
  height?: number;
  stroke?: string;
  fill?: string;
};

/**
 * ---------------------------------------------------------------------------
 * A custom icon with a circular head and a curved shoulder shape.
 */
export function LeafIcon({
  width = 40,
  height = 40,
  stroke = "#1DC5C4",
  fill = "none",
}: TCustomIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 40 40"
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0)">
        {/* Head */}
        <circle cx="20" cy="12" r="8" stroke={stroke} strokeWidth="2" />
        {/* Shoulders */}
        <path
          d="M10 32C10 27 15 24 20 24C25 24 30 27 30 32"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0">
          <rect width="40" height="40" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
