"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// import "swiper/css/autoplay";  // Import autoplay module if using autoplay
import { brandLogos, } from "@/constants";

// Optionally import other necessary modules
// import { Autoplay } from "swiper";  // Import Swiper modules for additional features like autoplay

export function BrandsLogoView() {
  return (
    <div className="py-8 bg-white">
      <Swiper
        slidesPerView={"auto"}
        spaceBetween={30}
        autoplay={{ delay: 3000 }}
        loop
        // modules={[Autoplay]}  // Add Autoplay module to the Swiper instance
        className="flex items-center justify-center"
      >
        {brandLogos.map((items) => (
          <SwiperSlide key={items.id} className="flex justify-center">
            {items.icon}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
