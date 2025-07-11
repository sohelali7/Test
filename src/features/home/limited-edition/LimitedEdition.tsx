"use client";

import { Button } from "@/components";
import { useLimitedEditionQuery } from "@/services";
// import { LimitedEditionData } from "@/constants/limited-edition";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface TimeLeft {
  hours: string;
  minutes: string;
  seconds: string;
}

export function LimitedEdition() {
  const router = useRouter();

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const { isError, isLoading, data } = useLimitedEditionQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log("data>>>", data);

  useEffect(() => {
  if (!data || data.length === 0 || !data[0]?.time) return;

  const storageKey = "limitedEditionExpiryTime";
  let expiryTime: number;

  // ✅ Step 1: Try to get from localStorage
  const storedExpiry = localStorage.getItem(storageKey);

  if (storedExpiry) {
    expiryTime = parseInt(storedExpiry, 10);
  } else {
    // ✅ Step 2: Create new expiryTime only once
    const timeParts = data[0].time.split(":");
    if (timeParts.length !== 3) return;

    const hours = parseInt(timeParts[0], 10) || 0;
    const minutes = parseInt(timeParts[1], 10) || 0;
    const seconds = parseInt(timeParts[2], 10) || 0;

    const now = new Date().getTime();
    expiryTime = now + hours * 60 * 60 * 1000 + minutes * 60 * 1000 + seconds * 1000;

    // ✅ Save it only first time
    localStorage.setItem(storageKey, expiryTime.toString());
  }

  // ✅ Step 3: Start countdown timer
  const countdown = setInterval(() => {
    const now = new Date().getTime();
    const timeRemaining = expiryTime - now;

    if (timeRemaining <= 0) {
      clearInterval(countdown);
      setTimeLeft({ hours: "00", minutes: "00", seconds: "00" });
      localStorage.removeItem(storageKey); 
      return;
    }

    const displayHours = Math.floor((timeRemaining / (1000 * 60 * 60)) % 24)
      .toString()
      .padStart(2, "0");
    const displayMinutes = Math.floor((timeRemaining / (1000 * 60)) % 60)
      .toString()
      .padStart(2, "0");
    const displaySeconds = Math.floor((timeRemaining / 1000) % 60)
      .toString()
      .padStart(2, "0");

    setTimeLeft({
      hours: displayHours,
      minutes: displayMinutes,
      seconds: displaySeconds,
    });
  }, 1000);


  return () => clearInterval(countdown);
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [data?.[0]?.time]); 

  const handleMoreProduct = () => {
    router.push(`/product`);
  };

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading data...</div>;
  }

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8
     bg-gray-900 text-white"
    >
      {data[0] && (
        <>
          {/* Image Section */}
          <div className="relative w-full lg:w-[100%] h-[400px] 2xl:h-[30vw]">
            <Image
              src={data[0]?.image}
              alt="Limited Edition Offer"
              className="object-cover"
              fill
            />
          </div>

          {/* Content Section */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <p className="text-[0.9rem] md:text-[1rem] 2xl:text-[1vw] text-skyBlue font-medium">
              {data[0].name}
            </p>
            <h2 className="text-[1.8rem] md:text-[2rem] 2xl:text-[2vw] font-semibold">
              {data[0].subtitle} {data[0].discount}% off
            </h2>
            <p className="text-[1rem] md:text-[1.2rem] 2xl:text-[1.2vw] font-light">
              {data[0].description}
            </p>
            <p className="text-[1rem] md:text-[0.9rem] 2xl:text-[1.1vw] font-light">
              Offer expires in:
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
              onClick={handleMoreProduct}
            />
          </div>
        </>
      )}
    </div>
  );
}
