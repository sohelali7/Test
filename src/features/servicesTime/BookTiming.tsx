"use client";

import { useServiceStore } from "@/services";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const generateDates = (baseDate: Date) => {
  const dates = [];
  for (let i = 0; i < 31; i++) {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() + i);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    dates.push({
      day: date.getDate(),
      month: date.toLocaleString("default", { month: "long" }),
      full: `${day}-${month}-${year}`,
    });
  }
  return dates;
};

export function BookTiming() {
  const { addItem } = useServiceStore();
  const router = useRouter();

  const today = new Date();
  const [baseDate, setBaseDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(
    generateDates(today)[2].full
  );
  const [selectedTime, setSelectedTime] = useState("09:00 AM");

  const dates = generateDates(baseDate);

  const getMonthYear = (date: Date) =>
    date.toLocaleString("default", { month: "long" });

  const getPreviousMonth = () => {
    const date = new Date(baseDate);
    date.setMonth(date.getMonth() - 1);
    return date.toLocaleString("default", { month: "short" });
  };

  const getNextMonth = () => {
    const date = new Date(baseDate);
    date.setMonth(date.getMonth() + 1);
    return date.toLocaleString("default", { month: "short" });
  };

  const isCurrentMonth = () => {
    const now = new Date();
    return (
      baseDate.getMonth() === now.getMonth() &&
      baseDate.getFullYear() === now.getFullYear()
    );
  };

  const handlePreviousMonth = () => {
    if (!isCurrentMonth()) {
      const prev = new Date(baseDate);
      prev.setMonth(prev.getMonth() - 1);
      setBaseDate(prev);
    }
  };

  const handleNextMonth = () => {
    const next = new Date(baseDate);
    next.setMonth(next.getMonth() + 1);
    setBaseDate(next);
  };

  const generateTimeSlots = (
    startHour = 8,
    endHour = 22,
    intervalMinutes = 30
  ) => {
    const timeSlots = [];
    const start = new Date();
    start.setHours(startHour, 0, 0, 0);

    const end = new Date();
    end.setHours(endHour, 0, 0, 0);

    while (start < end) {
      const hours = start.getHours();
      const minutes = start.getMinutes();
      const period = hours >= 12 ? "PM" : "AM";
      const displayHour = hours % 12 === 0 ? 12 : hours % 12;
      const displayMinutes = minutes.toString().padStart(2, "0");

      timeSlots.push(`${displayHour}:${displayMinutes} ${period}`);

      start.setMinutes(start.getMinutes() + intervalMinutes);
    }

    return timeSlots;
  };

  const timeSlots = generateTimeSlots();

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 md:p-10 lg:p-16 xl:p-20 2xl:max-w-[48vw]">
      <h1 className="text-center text-2xl 2xl:text-[1.5vw] sm:text-3xl md:text-4xl font-bold 2xl:mb-[1vw] mb-4">
        Book Timing
      </h1>

      {/* Month Navigation */}
      <div className="flex justify-between items-center 2xl:mb-[1vw] mb-4">
        <button
          onClick={handlePreviousMonth}
          disabled={isCurrentMonth()}
          className={`${isCurrentMonth()
            ? "cursor-not-allowed opacity-50"
            : "hover:text-black"
            }`}
        >
          <FaArrowLeft size={20} className="text-mutedBlueGray]" />
        </button>

        <div className="flex gap-6 2xl:gap-[1.5vw] font-semibold 2xl:text-[1vw] text-mutedBlueGray">
          <span>{getPreviousMonth()}</span>
          <span className="text-black font-semibold">
            {getMonthYear(baseDate)}
          </span>
          <span>{getNextMonth()}</span>
        </div>

        <button onClick={handleNextMonth}>
          <FaArrowRight size={20} className="text-mutedBlueGray hover:text-black" />
        </button>
      </div>

      {/* Date Selection */}
      <div className="flex items-center gap-2 2xl:gap-[0.5vw] sm:gap-3 mb-4 2xl:mb-[1vw] overflow-x-auto scrollbar-hide whitespace-nowrap">
        {dates.map((date) => (
          <div
            key={date.full}
            onClick={() => setSelectedDate(date.full)}
            className={`flex-shrink-0 w-20 h-10 2xl:h-[3vw] 2xl:w-[5vw] px-[2rem] py-2 flex items-center sm:w-16 sm:h-12 rounded border 2xl:rounded-[0.25vw]  2xl:text-[1vw] text-sm sm:text-base justify-center cursor-pointer ${selectedDate === date.full
              ? "bg-purple-100 border-cardViolet text-cardViolet"
              : "bg-white border-gray-300 text-mutedBlueGray"
              }`}
          >
            {date.day}
          </div>
        ))}
      </div>

      <div className=" flex justify-between items-center flex-col">
        {/* Flexible Timing Offer */}
        <div className="bg-white border-2  w-[20rem] 2xl:w-[20vw] border-skyBlue rounded p-3 mb-4 2xl:p-[1vw] 2xl:mb-[1vw]">
          <div className="flex justify-between items-center font-semibold text-mutedBlueGray">
            <span className="text-black text-base 2xl:text-[1vw] font-bold">Flexible</span>
          </div>
          <p className="text-sm 2xl:text-[0.875vw] font-normal text-priceColor pt-1 2xl:pt-[0.25vw]">
            Cleaner will arrive {selectedTime}
          </p>
        </div>

        {/* Time Slots */}
        <div className="grid grid-cols-1 w-[20rem] 2xl:w-[20vw] justify-between items-center gap-2 2xl:gap-[0.5vw] 2xl:mb-[3vw] mb-6 overflow-y-auto max-h-[44vh] scrollbar-hide">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => setSelectedTime(slot)}
              className={`py-2 2xl:py-[0.5vw] text-sm  2xl:text-[1vw] sm:text-base rounded-xl 2xl:rounded-[0.75vw] 2xl:border border w-full ${selectedTime === slot
                ? "border-cardViolet bg-lightPurple text-cardViolet"
                : "border-darkGray text-customButton"
                }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          className="bg-skyBlue text-white 2xl:px-[1.25vw] 2xl:py-[0.5vw] px-6 py-2 rounded 2xl:rounded-[0.25vw] w-full max-w-[12rem] 2xl:max-w-[13vw] font-bold text-xl 2xl:text-[1.25vw] hover:bg-skyBlue"
          onClick={() => {
            addItem({
              orderDate: selectedDate,
              arrivalTime: selectedTime,
            });
            router.push("/frequency");
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
