import React from "react";

type TDeliveryIconProps = {
  // width?: number;
  // height?: number;
  stroke?: string;
  customSize?:string
};

export function DeliveryIcon({
  // width = 74,
  // height = 48,
  stroke = "black",
  customSize=""
}: TDeliveryIconProps) {
  return (
    <svg
      width=""
      height=""
      viewBox="0 0 74 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize}
    >
      <g clipPath="url(#clip0_153_2850)">
        <path
          d="M18.1895 19.9551L24.6614 26.427L37.3355 13.7528"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.07718 40.1798H6.8637H4.16707H2.81875H2.00977V39.5056V38.1573V35.3258V17.9326V5.93259C2.00977 3.23596 4.16707 0.943821 6.8637 0.943821H43.8075C46.5041 0.943821 48.6615 3.23596 48.6615 5.93259V17.9326V35.3258V38.1573V39.5056V40.1798H47.9873H46.639H43.8075H22.5041"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M53.2464 40.1798H48.6621V14.9663H62.8194L68.752 28.3146"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M55.1328 14.9663V28.1798H68.8856H69.9643C71.1778 28.1798 72.2564 29.3933 72.2564 30.7416V39.7753H67.4025"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.0893 46.9213C18.887 46.9213 21.9657 43.8427 21.9657 40.0449C21.9657 36.2472 18.887 33.1685 15.0893 33.1685C11.2916 33.1685 8.21289 36.2472 8.21289 40.0449C8.21289 43.8427 11.2916 46.9213 15.0893 46.9213Z"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M60.2573 46.9213C64.055 46.9213 67.1337 43.8427 67.1337 40.0449C67.1337 36.2472 64.055 33.1685 60.2573 33.1685C56.4595 33.1685 53.3809 36.2472 53.3809 40.0449C53.3809 43.8427 56.4595 46.9213 60.2573 46.9213Z"
          stroke={stroke}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_153_2850">
          <rect
            width={72.1348}
            height={48}
            fill="white"
            transform="translate(0.931641)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
