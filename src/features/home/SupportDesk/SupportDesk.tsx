import { SupportLinks } from "@/constants";
import React from "react";

export function SupportDesk() {

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] h-[200px] bg-#F9F9F9">
      {" "}
      <div className="flex justify-around items-center">
        {SupportLinks.map((data,index) => (
          <div key={index} className="">
           <span>{data.icon}</span>
           <h1 className="mt-2 font-bold text=[20px]">{data.title}</h1>
           <p className="mt-2 font-light text-[16px]">{data.subTitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
