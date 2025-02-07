"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";

// import "swiper/css/autoplay";

import { brandLogos } from "@/constants";
import { Autoplay } from "swiper/modules"; // ✅ Correct import for Autoplay module

export function BrandsLogoView() {
  return (
    <div className="py-[3rem] 2xl:py-[2vw] bg-white">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        centeredSlides
        navigation={{
          nextEl: ".testimonial-button-next",
          prevEl: ".testimonial-button-prev",
        }}
        loop={true}
        className=" flex items-center justify-center"
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 1.5,
            spaceBetween: 20,
          },
          1280: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          2560: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
        }}
      >
        {brandLogos.map((items) => (
          <SwiperSlide
            key={items.id}
            className="flex justify-center items-center border-l-4  border-lightGray 2xl:gap-4 "
          >
            <Image
              src={items.image}
              alt="Brand Logo"
              width={200}
              height={100}
              className="h-full 2xl:w-[18rem] "
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
