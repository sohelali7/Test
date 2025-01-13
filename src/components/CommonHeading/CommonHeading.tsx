import React from "react";

/**
 * CommonHeading component is a reusable heading section with a title and a decorative horizontal line.
 * It is responsive and adjusts the layout of the title and line based on the screen size.
 *
 * @param {string} title - The text to be displayed as the heading.
 * @param {string} lineStyle - Additional class names to style the horizontal line element.
 *
 * @example
 * // Usage of the CommonHeading component
 * <CommonHeading title="Welcome Joseph" lineStyle="bg-red-500" />
 *
 * @returns {JSX.Element} A section with a heading and a horizontal line.
 */
type TCommonHeadingProps = {
  title: string; // The title to be displayed in the heading
  lineStyle?: string; // Optional additional class names for the horizontal line
};

export function CommonHeading({ 
  title, 
  lineStyle = "w-full" 
}: TCommonHeadingProps) {
  return (
    <section className="flex items-center justify-between gap-4">
      <h1 className="text-[#656565] text-[1.4rem] 2xl:text-[1.7vw] 2xl:leading-[1.7vw] text-nowrap ">
        {title}
      </h1>
      <div
        className={`h-[2px] bg-backgroundlinear ${lineStyle}`}
      ></div>
    </section>
  );
}
