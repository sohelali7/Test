"use client";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

import { testimonialsData } from "@/constants";
import { TestimonialCard } from "./TestimonialCard";

import "swiper/css";
import "swiper/css/navigation";
import { HeadingTitle } from "@/components";
// import { poppins } from "@/utils";
// import { GoldenStarIcon } from "@/features/icons";
// import { Counter, GradualSpacing, LettersPullUp } from "@/features";

/**
 * Displays a testimonials section with customer feedback, including:
 * - Customer satisfaction stats with animated counters.
 * - A swiper carousel showcasing individual testimonials.
 *
 * @returns {JSX.Element} The testimonials section with statistics and a slider.
 */
export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    
    <div className=" bg-lightGray">
    <div className="flex flex-col gap-6 2xl:gap-[1.5vw] bg-lightGray px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 px-[1rem] py-[1rem]">
        <div className="flex justify-center items-center">
          <HeadingTitle
            title="Testimonials -"
            subtitle="What our Customer say"
            products={false}
          />
        </div>

        <div className="flex flex-col items-center md:flex-row justify-center md:items-start gap-8 2xl:gap-[3vw]">
          <div className="flex fle-row gap-2 text-center">
            <p className="text-gray-600  bg-purple-200 rounded-full p-[0.5rem] 2xl:text-[1vw] 2xl:leading-[1.3vw]">
              <FaChevronLeft className="text-purple-700"  />
            </p>
            <p className="text-gray-600 bg-purple-200 rounded-full p-[0.5rem] 2xl:text-[1vw] 2xl:leading-[1.3vw]">
              <FaChevronRight className="text-purple-700" />
            </p>
          </div>
        </div>
      </div>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        centeredSlides
        navigation={{
          nextEl: ".testimonial-button-next",
          prevEl: ".testimonial-button-prev",
        }}
        loop={true}
        className="w-full h-full"
        autoplay={{
          delay: 3000,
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
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {testimonialsData.map((testimonial, index) => (
          <SwiperSlide key={index} className="py-[2vw] md:mx-2">
            <TestimonialCard
              data={testimonial}
              isActive={index === activeIndex}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </div>
  );
}
