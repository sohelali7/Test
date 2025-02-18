import React from "react";

type TPlayIconProps = {
  width?: number;
  height?: number;
  fill?: string;
};

/**
 * ---------------------------------------------------------------------------
 * A play button icon inside a circular background.
 */
export function PlayIcon({
  width = 50,
  height = 50,
  fill = "#1DC5C4",
}: TPlayIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="25" cy="25" r="25" fill={fill} />
      <path d="M20 16V34L34 25L20 16Z" fill="white" />
    </svg>
  );
}
