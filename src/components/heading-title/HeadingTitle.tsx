import { ArrowRightIcon } from "@/features";
import React from "react";

interface HeadingTitleProps {
  title: string;
  subtitle: string;
  products: boolean;
}
export function HeadingTitle({ title, subtitle, products }: HeadingTitleProps) {
  return (
    <div className={`${products ? "flex justify-between items-center flex-wrap " : ""}`}>
      <div>
        {" "}
        <p
          className={`${
            products ? "text-left" : "text-center"
          } text-customLightPurple font-bold text-[1.2rem] 2xl:text-[1.5vw]`}
        >
          {title}
        </p>
        <h1
          className={`${
            products ? "text-left" : "text-center"
          } className="text-[1.2rem] 2xl:text-[1.5vw] font-bold mb-6`}
        >
          {subtitle}
        </h1>
      </div>

      <div>
        {products ? (
          <p className="flex items-center justify-center text-[1.2rem] 2xl:text-[1.5vw] text-customLightPurple font-bold underline underline-offset-4">
            More Products <ArrowRightIcon customMargin={2}  width={18} height={18} fill="#AF5AD0"/>
          </p>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
