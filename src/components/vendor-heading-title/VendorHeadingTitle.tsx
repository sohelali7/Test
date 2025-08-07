import React from "react";
import Link from "next/link";
import { GoTriangleRight } from "react-icons/go";
import { Button } from "../button";

/**
 * Represents a single breadcrumb item.
 */
interface BreadcrumbItem {
  label: string; // Name of the breadcrumb
  href?: string; // Optional: Link for the breadcrumb
}

/**
 * Props for the VendorHeadingTitle component.
 */
interface PageHeaderProps {
  title: string; // Main heading title
  breadcrumbs?: BreadcrumbItem[]; // Breadcrumb navigation items
  showButton?: boolean; // Determines whether the button should be displayed
  buttonTitle?: string; // Custom title for the button
  onClick?: () => void; // Function to handle button click
  disabled?: boolean;
}

/**
 * VendorHeadingTitle Component
 *
 * This component displays a heading, optional breadcrumbs for navigation, and an optional button.
 * The button appears only if `showButton` is set to `true`, and its title can be customized using `buttonTitle`.
 *
 * @param {PageHeaderProps} props - The properties for the component.
 * @returns {JSX.Element} The rendered VendorHeadingTitle component.
 */
export const VendorHeadingTitle: React.FC<PageHeaderProps> = ({
  title,
  breadcrumbs,
  showButton,
  buttonTitle,
  onClick,
  disabled = false,
}) => {
  return (
    <div className=" flex justify-between items-center">
      <div className="mb-4">
        {/* Title */}
        <h1 className="text-[1rem] md:text-[1.4rem] 2xl:text-[1.5vw] font-bold">
          {title}
        </h1>

        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mt-1 flex items-center md:gap-[0.5rem] 2xl:gap-[0.5vw] gap-[0rem]">
            {breadcrumbs.map((item, index) => (
              <div key={index} className="flex items-center gap-[0.5rem]">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-[.8rem] md:text-[1rem] 2xl:text-[1.2vw] text-customLightPurple hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <p className="text-[0.8rem] md:text-[1rem] 2xl:text-[1.2vw] text-textGray">
                    {item.label}
                  </p>
                )}
                {index < breadcrumbs.length - 1 && (
                  <GoTriangleRight className="text-iconGray md:text-[1.3rem] text-[1rem] 2xl:text-[1.3vw]" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <div>
        {/* Button (only shown if showButton is true) */}
        {showButton && (
          <Button
            disabled={disabled}
            customeclass=""
            variant="purple"
            title={buttonTitle}
            onClick={onClick}
            widthClass="2xl:w-[8vw]"
            heightClass="2xl:h-[3vw]"
          />
        )}
      </div>
    </div>
  );
};
