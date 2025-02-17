"use client";
import React, { useState, useRef } from "react";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import { HeadingTitle } from "@/components";
import { testimonialsData } from "@/constants";
import { SellersTestimonialCard } from "./SellersTestimonialCard";
export function SellersTestimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperRef | null>(null); // Define the ref with Swiper type

  const goNext = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideNext(); // Move to next slide
    }
  };

  const goPrev = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slidePrev(); // Move to previous slide
    }
  };
  return (
    <div className='px-4 md:px-10 xl:px-[6vw] py-[5vw]'> <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0 px-[1rem] py-[1rem]">
    <div className="flex justify-center items-center">
      <HeadingTitle
        title="Testimonial -"
        subtitle="Success Stories From Our Sellers"
        products={false}
      />
    </div>

    <div className="flex flex-row gap-4 text-center">
      <button
        onClick={goPrev}
        className="text-gray-600 bg-purple-200 rounded-full p-[0.5rem] 2xl:p-[0.5vw]"
      >
        <FaChevronLeft className="text-purple-700 w-5 h-5 2xl:w-[2vw] 2xl:h-[2vw]"/>
      </button>
      <button
        onClick={goNext}
        className="text-gray-600 bg-purple-200 rounded-full p-[0.5rem] 2xl:p-[0.5vw] "
      >
        <FaChevronRight className="text-purple-700 w-5 h-5 2xl:w-[2vw] 2xl:h-[2vw]"/>
      </button>
    </div>
  </div>

  <Swiper
    ref={swiperRef}
    modules={[Navigation, Autoplay]}
    spaceBetween={20}
    slidesPerView={1}
    centeredSlides
    loop={true}
    className="w-full h-full"
    breakpoints={{
      0: { slidesPerView: 1, spaceBetween: 20 },
      768: { slidesPerView: 1.5, spaceBetween: 20 },
      1280: { slidesPerView: 3, spaceBetween: 20 },
    }}
    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
  >
    {testimonialsData.map((testimonial, index) => (
      <SwiperSlide key={index} className="py-[2vw] md:mx-2">
        <SellersTestimonialCard
          data={testimonial}
          isActive={index === activeIndex}
        />
      </SwiperSlide>
    ))}
  </Swiper></div>
  )
}

