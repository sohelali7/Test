import { InstagramLinks } from "@/constants/instagram-links";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export function Instagram() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Header Section */}
      <div className="flex flex-col items-center justify-center">
        <span className="text-skyBlue text-center font-semibold text-[0.9rem] md:text-[1.2rem] 2xl:text-[1.2vw]">NEWSFEED</span>
        <h1 className="text-center font-medium mb-2 text-[1.8rem] md:text-[2.2rem] 2xl:text-[2.4vw]">Instagram</h1>
        <p className="text-center font-normal text-[0.9rem] md:text-[1.2rem] 2xl:text-[1.4vw]">
          Follow us on social media for more discount & promotions
        </p>
        {/* Instagram Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-4 gap-6 mt-4">
          {InstagramLinks.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow-sm w-[262px] h-[262px] 2xl:w-[17vw] 2xl:h-[17vw]"
            >
              <Link
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={product.src}
                  alt={product.alt}
                  className="w-full h-full object-cover rounded-lg"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
