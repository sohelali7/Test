import { SupportLinks } from "@/constants";
import React from "react";

export function SupportDesk() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] bg-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center items-center">
        {SupportLinks?.map((data, index) => (
          <div
            key={index}
            className="text-center flex flex-col items-center justify-center  p-4 "
          >
            <span className="mb-2">{data?.icon}</span>
            <h1 className="mt-2 font-bold lg:text-[1.2rem] text-[1rem] 2xl:text-[1.2vw]">
              {data?.title}
            </h1>
            {/* <p className="mt-2 font-light lg:text-[1rem] text-[0.9rem] 2xl:text-[1.2vw]">
              {data?.subTitle}
            </p> */}
          </div>
        ))}
      </div>
    </div>
  );
}
