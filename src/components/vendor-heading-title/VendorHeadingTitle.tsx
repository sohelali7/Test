import React from "react";
import Link from "next/link"; // or your preferred router (e.g., react-router-dom)
import { GoTriangleRight } from "react-icons/go";

interface BreadcrumbItem {
  label: string;
  href?: string; // optional, for clickable breadcrumb
}

interface PageHeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const VendorHeadingTitle: React.FC<PageHeaderProps> = ({
  title,
  breadcrumbs,
}) => {
  return (
    <div className="mb-4">
      {/* Title */}
      <h1 className="text-[1rem] md:text-[1.4rem] 2xl:text-[1.4vw] font-bold">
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
                  className="text-[0.7rem] md:text-[1rem] 2xl:text-[1vw] text-customLightPurple hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <p className="text-[0.7rem] md:text-[1rem] 2xl:text-[1vw] text-textGray">
                  {item.label}
                </p>
              )}
              {index < breadcrumbs.length - 1 && (
                <GoTriangleRight className="text-iconGray md:text-[1.3rem] text-[1rem]" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
