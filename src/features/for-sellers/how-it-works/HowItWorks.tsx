"use client";
import { Button, HeadingTitle } from "@/components";
import { HowItWorksData, ImageRegistry } from "@/constants";
import Image from "next/image";
import React from "react";

export function HowItWorks() {
  return (
    <div className="bg-white px-4 md:px-10 xl:px-[6vw] py-[5vw]">
      <HeadingTitle
        title="How It Works -"
        subtitle="How To Get Started In 3 Simple Step"
        products={false}
      />
      <div className="flex flex-col md:flex-row md:items-end items-center justify-between space-y-12 md:space-y-0 relative">
        <Image
          src={ImageRegistry.Vector}
          alt="image"
          className="md:flex hidden w-[70%] absolute  top-[50%] translate-y-[30%] 2xl:top-[50%] 2xl:translate-y-[0%]  left-[50%] translate-x-[-50%]"
        />
        {HowItWorksData.map(({ id, title, description, buttonText, image }) => (
          <div
            key={id}
            className="flex flex-col items-center text-center gap-[0.5rem]"
          >
            <div className="mb-4 w-[12rem] 2xl:w-[12vw]">
              <Image
                src={image}
                alt="image"
                className="w-full h-full object-cover"
              />
            </div>

            <span className=" bg-customLightPurple p-[0.6rem] rounded-full font-light text-white text-[0.8rem] 2xl:text-[1vw]">
              {id}
            </span>

            <h2 className="text-[1.1rem] 2xl:text-[1.4vw] font-bold ">
              {title}
            </h2>
            <p className="text-[1rem] 2xl:text-[1.1vw]">{description}</p>

            <Button customeclass="" variant="skyBlue" title={buttonText} />
          </div>
        ))}
      </div>
    </div>
  );
}
