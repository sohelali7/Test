import React from "react";

type TAccountIconProps = {
  // width?: number;
  // height?: number;
  stroke?: string;
  customSize?:string
};

/**
 * A user icon component based on the given SVG structure.
 */
export function AccountIcon({
  // width = 34,
  // height = 48,
  stroke = "black",
  customSize=""
}: TAccountIconProps) {
  return (
    <svg
      fill="none"
      height=""
      viewBox="0 0 34 48"
      width=""
      xmlns="http://www.w3.org/2000/svg"
      className={customSize}
    >
      <g clipPath="url(#clip0)">
        <path
          d="M26.3431 10.0085C26.3431 15.1149 22.1559 19.3021 17.0495 19.3021C11.9431 19.3021 7.75586 15.1149 7.75586 10.0085C7.75586 4.90213 11.9431 0.714893 17.0495 0.714893C22.258 0.817021 26.3431 4.90213 26.3431 10.0085Z"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
        />
        <path
          d="M16.846 47.183H32.4715C32.7779 47.183 33.0843 46.8766 33.0843 46.5702V42.4851C33.0843 33.4979 25.9353 26.2468 17.0502 26.2468H16.9481C8.063 26.2468 0.914062 33.4979 0.914062 42.4851V46.5702C0.914062 46.8766 1.22045 47.183 1.52683 47.183H17.1524"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
        />
      </g>
      <defs>
        <clipPath id="clip0">
          <rect
            width="33.8043"
            height="48"
            fill="white"
            transform="translate(0.0976562)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
