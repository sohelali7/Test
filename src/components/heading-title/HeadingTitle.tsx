import { ArrowRightIcon } from "@/features";
import React from "react";

interface HeadingTitleProps {
  title: string;
  subtitle: string;
  products: boolean;
  onClick?: () => void; // Optional click handler
  buttonText?: string;
}

export function HeadingTitle({
  title,
  subtitle,
  products,
  onClick,
  buttonText,
}: HeadingTitleProps) {
  return (
    <div
      className={`${
        products ? "flex justify-between items-center flex-wrap w-full " : ""
      }`}
    >
      <div>
        <p
          className={`${
            products ? "text-left" : "text-center"
          } text-customLightPurple font-medium text-[1.2rem] 2xl:text-[1.2vw]`}
          style={{ WebkitTapHighlightColor: "transparent" }}
        >
          {title} -
        </p>
        <h1
          className={`${
            products ? "text-left" : "text-center"
          } text-[1.5rem] 2xl:text-[2.5vw] font-bold mb-6 2xl:mb-[1.5vw]`}
          style={{ WebkitTapHighlightColor: "transparent" }}
        >
          {subtitle}
        </h1>
      </div>

      <div>
        {products && onClick && (
          <button
            onClick={onClick}
            className="flex items-center justify-center text-[1.2rem] 2xl:text-[1.5vw] text-customLightPurple font-bold underline underline-offset-4 2xl:gap-[0.25vw] gap-1"
          >
            {buttonText || "More Products"}
            <span>
              <ArrowRightIcon
                customMargin={2}
                width={18}
                height={18}
                fill="#AF5AD0"
              />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
