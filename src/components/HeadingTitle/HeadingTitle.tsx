import { ArrowRightIcon } from "@/features";
import React from "react";

interface HeadingTitleProps {
  title: string;
  subtitle: string;
  products: boolean;
}
export function HeadingTitle({ title, subtitle, products }: HeadingTitleProps) {
  return (
    <div className={`${products ? "flex justify-between" : ""}`}>
      <div>
        {" "}
        <p
          className={`${
            products ? "text-left" : "text-center"
          } text-customLightPurple font-bold`}
        >
          {title}
        </p>
        <h1
          className={`${
            products ? "text-left" : "text-center"
          } text-3xl font-bold mb-8`}
        >
          {subtitle}
        </h1>
      </div>

      <div>
        {products ? (
          <p className="flex items-center justify-center text-customLightPurple font-bold underline underline-offset-2">
            More Products <ArrowRightIcon customMargin={2}  width={18} height={18} fill="#AF5AD0"/>
          </p>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
