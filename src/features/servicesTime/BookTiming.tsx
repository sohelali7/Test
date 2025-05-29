"use client";

import { useServiceStore } from "@/services";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// Generate next 14 days dynamically from a base date
const generateDates = (baseDate: Date) => {
  const dates = [];
  for (let i = 0; i < 31; i++) {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() + i);
    dates.push({
      day: date.getDate(),
      month: date.toLocaleString("default", { month: "long" }),
      full: date.toISOString().split("T")[0], // "YYYY-MM-DD"
    });
  }
  return dates;
};

const timeSlots = [
  "08:00am",
  "08:30am",
  "09:00am",
  "09:30am",
  "10:00am",
  "10:30am",
  "11:00am",
  "11:30am",
  "12:00pm",
  "12:30pm",
  "01:00pm",
];

export function BookTiming() {
  const { addItem } = useServiceStore();
  const router = useRouter();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(
    generateDates(new Date())[2].full
  );
  const [selectedTime, setSelectedTime] = useState("09:00am");

  const dates = generateDates(currentDate);

  const getMonthYear = (date: Date) =>
    date.toLocaleString("default", { month: "long" });

  const getPreviousMonth = () => {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() - 1);
    return date.toLocaleString("default", { month: "short" });
  };

  const getNextMonth = () => {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() + 1);
    return date.toLocaleString("default", { month: "short" });
  };

  const handlePreviousMonth = () => {
    const prev = new Date(currentDate);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentDate(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(currentDate);
    next.setMonth(next.getMonth() + 1);
    setCurrentDate(next);
  };

  const handleNavigate = () => {
    addItem({
      orderDate: selectedDate, // "YYYY-MM-DD" format
      arrivalTime: selectedTime, // e.g. "09:00am"
    });
    router.push("/frequency");
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 md:p-10 lg:p-16 xl:p-20 2xl:max-w-5xl">
      <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
        Book Timing
      </h1>

      {/* Month Navigation */}
      <div className="flex justify-between items-center mb-4">
        <button onClick={handlePreviousMonth}>
          <FaArrowLeft size={20} className="text-gray-700 hover:text-black" />
        </button>
        <div className="flex gap-6 font-medium text-gray-600">
          <span>{getPreviousMonth()}</span>
          <span className="text-black font-semibold">
            {getMonthYear(currentDate)}
          </span>
          <span>{getNextMonth()}</span>
        </div>
        <button onClick={handleNextMonth}>
          <FaArrowRight size={20} className="text-gray-700 hover:text-black" />
        </button>
      </div>

      {/* Date Selection */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4 overflow-x-auto scrollbar-hide">
        {dates.map((date) => (
          <div
            key={date.full}
            onClick={() => setSelectedDate(date.full)}
            className={`w-15 h-10 px-[2rem] py-2 flex items-center sm:w-12 sm:h-12 rounded border text-sm sm:text-base justify-center ${
              selectedDate === date.full
                ? "bg-purple-100 border-purple-500 text-purple-600"
                : "bg-white border-gray-300 text-gray-800"
            }`}
          >
            {date.day}
          </div>
        ))}
      </div>

      {/* Flexible Timing Offer */}
      <div className="bg-white border-2 border-teal-300 rounded p-4 mb-4">
        <div className="flex justify-between items-center font-semibold text-gray-800">
          <span className="text-black font-bold">Flexible</span>
          {/* <span className="text-black">Save $8.10 off</span> */}
        </div>
        <p className="text-sm text-gray-600 mt-1">
          Cleaner will arrive {selectedTime}
        </p>
      </div>

      {/* Time Slots */}
      <div className="grid grid-cols-1 gap-2 mb-6 overflow-y-auto max-h-[44vh] scrollbar-hide">
        {timeSlots.map((slot) => (
          <button
            key={slot}
            onClick={() => setSelectedTime(slot)}
            className={`py-2 text-sm 2xl:text-[1vw] sm:text-base rounded-xl border w-full ${
              selectedTime === slot
                ? "border-purple-500 bg-purple-100 text-purple-600"
                : "border-gray-300 text-gray-700"
            }`}
          >
            {slot}
          </button>
        ))}
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          className="bg-teal-500 text-white px-6 py-2 rounded w-full max-w-[200px] font-semibold hover:bg-teal-600"
          onClick={handleNavigate}
        >
          Next
        </button>
      </div>
    </div>
  );
}
