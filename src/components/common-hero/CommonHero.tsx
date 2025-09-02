import { HomeIcon } from "@/features/icons/HomeIcon";
import { NextArrowIcon } from "@/features/icons/NextArrowIcon";
import Link from "next/link";
import React from "react";

// Array of breadcrumb links
interface IBreadcrumbHeaderProps {
  breadcrumbs: { label: string; href?: string }[];
}

export function CommonHero({ breadcrumbs }: IBreadcrumbHeaderProps) {
  return (
    <div className="common-hero-container flex justify-start items-center px-4 md:px-10 xl:px-[6vw] py-4 lg:py-[2vw]">
      <nav className="text-sm ">
        <ol className="flex items-center justify-center space-x-2">
          <span className="flex items-center justify-center  w-[1rem] h-[1rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] xl:w-[1.3rem] xl:h-[1.3rem]">
            {" "}
            <HomeIcon />
          </span>
          <span className="flex items-center justify-center mx-2  w-[0.5rem] h-[0.5rem] 2xl:w-[0.7vw] 2xl:h-[0.7vw] ">
            <NextArrowIcon />
          </span>
          {breadcrumbs.map((breadcrumb, index) => (
            <li key={index} className="flex items-center justify-center">
              {breadcrumb.href ? (
                <Link
                  href={breadcrumb.href}
                  className="hover:underline hover:underline-offset-4 text-textGray 2xl:text-[1.2vw] xl:text-[1vw]"
                >
                  {breadcrumb.label}
                </Link>
              ) : (
                <span className="text-skyBlue 2xl:text-[1.2vw] xl:text-[1vw]">
                  {breadcrumb.label}
                </span>
              )}
              {index < breadcrumbs.length - 1 && (
                <span className="flex items-center justify-center mx-2  w-[0.5rem] h-[0.5rem] 2xl:w-[0.7vw] 2xl:h-[0.7vw] ">
                  <NextArrowIcon />
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {/* <h1 className="text-xl 2xl:text-[1.25vw] font-bold mt-2">{title}</h1> */}
    </div>
  );
}
