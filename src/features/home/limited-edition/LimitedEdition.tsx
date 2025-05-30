"use client";

import { Button } from "@/components";
import { LimitedEditionData } from "@/constants/limited-edition";
import Image from "next/image";
import { useEffect, useState } from "react";

interface TimeLeft {
  hours: string;
  minutes: string;
  seconds: string;
}

export function LimitedEdition() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    let offerEndTime: number;

    // Check if we already have an offer end time in localStorage
    const savedEndTime = localStorage.getItem("limitedOfferEndTime");

    if (savedEndTime) {
      offerEndTime = parseInt(savedEndTime, 10);
    } else {
      // First time visit, set the offer to end in 2 hours
      offerEndTime = new Date().getTime() + 2 * 60 * 60 * 1000;
      localStorage.setItem("limitedOfferEndTime", offerEndTime.toString());
    }

    const countdown = setInterval(() => {
      const now = new Date().getTime();
      const timeDifference = offerEndTime - now;

      if (timeDifference > 0) {
        const hours = Math.floor(
          (timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (timeDifference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

        setTimeLeft({
          hours: hours.toString().padStart(2, "0"),
          minutes: minutes.toString().padStart(2, "0"),
          seconds: seconds.toString().padStart(2, "0"),
        });
      } else {
        clearInterval(countdown);
        setTimeLeft({
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        localStorage.removeItem("limitedOfferEndTime"); // optional: clear so next time it can restart
      }
    }, 1000);

    return () => clearInterval(countdown);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 bg-gray-900 text-white rounded-lg">
      {/* Image Section */}
      <div className="relative w-full lg:w-[100%] h-[400px] 2xl:h-[30vw]">
        <Image
          src={LimitedEditionData.image}
          alt="Limited Edition Offer"
          className="object-cover rounded-lg"
          fill
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-col items-center lg:items-start gap-4 pb-4">
        <p className="text-[0.9rem] md:text-[1rem] 2xl:text-[1vw] text-skyBlue font-medium">
          {LimitedEditionData.subtitle}
        </p>
        <h2 className="text-[1.8rem] md:text-[2rem] 2xl:text-[2vw] font-semibold">
          {LimitedEditionData.title}
        </h2>
        <p className="text-[1rem] md:text-[1.2rem] 2xl:text-[1.2vw] font-light">
          {LimitedEditionData.description}
        </p>
        <p className="text-[1rem] md:text-[0.9rem] 2xl:text-[1.1vw] font-light">
          {LimitedEditionData.text}
        </p>

        {/* Countdown Timer */}
        <div className="flex items-center gap-4">
          <span className="bg-gray-800 text-white text-[1rem] md:text-[0.9rem] 2xl:text-[1.2vw] font-mono px-4 py-2 rounded-md border">
            {timeLeft.hours}
          </span>
          <span className="bg-gray-800 text-white font-mono text-[1rem] md:text-[0.9rem] 2xl:text-[1.2vw] px-4 py-2 rounded-md border">
            {timeLeft.minutes}
          </span>
          <span className="bg-gray-800 text-white font-mono text-[1rem] md:text-[0.9rem] 2xl:text-[1.2vw] px-4 py-2 rounded-md border">
            {timeLeft.seconds}
          </span>
        </div>

        {/* Action Button */}
        <Button
          customeclass=""
          title="Buy Now"
          variant="teal"
          widthClass="2xl:w-[10vw]"
        />
      </div>
    </div>
  );
}
