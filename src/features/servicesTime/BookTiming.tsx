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
      raw: date,
    });
  }
  return dates;
};

export function BookTiming() {
  const { addItem } = useServiceStore();
  const router = useRouter();

  const today = new Date();
  const todayDateString = today.toDateString();
  const [baseDate, setBaseDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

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

  const handleImmediateClick = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    const fullDate = `${day}-${month}-${year}`;

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 === 0 ? 12 : hours % 12;
    const displayMinutes = String(minutes).padStart(2, "0");
    const time = `${displayHour}:${displayMinutes} ${period}`;

    addItem({
      orderDate: fullDate,
      arrivalTime: time,
    });

    router.push("/frequency");
  };

  const handleNextClick = () => {
    if (!selectedDate || !selectedTime) return;
    addItem({
      orderDate: selectedDate,
      arrivalTime: selectedTime,
    });
    router.push("/frequency");
  };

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
          className={`${
            isCurrentMonth()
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
          <FaArrowRight
            size={20}
            className="text-mutedBlueGray hover:text-black"
          />
        </button>
      </div>

      {/* Date Selection */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 overflow-x-auto scrollbar-hide whitespace-nowrap">
        {dates.map((date) => {
          const isDisabled = date.raw < new Date(todayDateString);
          return (
            <div
              key={date.full}
              onClick={() => {
                if (!isDisabled) setSelectedDate(date.full);
              }}
              className={`flex-shrink-0 w-20 h-10 px-[2rem] py-2 flex items-center sm:w-12 sm:h-12 rounded border text-sm sm:text-base justify-center ${
                isDisabled
                  ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                  : selectedDate === date.full
                  ? "bg-purple-100 border-purple-500 text-purple-600"
                  : "bg-white border-gray-300 text-gray-800 cursor-pointer"
              }`}
            >
              {date.day}
            </div>
          );
        })}
      </div>

      {/* Flexible Timing Offer */}
      <div
        onClick={handleImmediateClick}
        className="bg-white border-2 border-teal-300 rounded p-4 mb-4 cursor-pointer hover:bg-teal-50 transition"
      >
        <div className="flex justify-between items-center font-semibold text-gray-800">
          <span className="text-black font-bold">Immediate</span>
        </div>
      </div>

      {/* Time Slots */}
      <div className="grid grid-cols-1 gap-2 mb-6 overflow-y-auto max-h-[44vh] scrollbar-hide">
        {timeSlots.map((slot) => {
          const [hourMinute, period] = slot.split(" ");
          const [hourStr, minuteStr] = hourMinute.split(":");
          const hour = parseInt(hourStr, 10);
          const minute = parseInt(minuteStr, 10);
          const slot24Hr =
            period === "PM" && hour !== 12
              ? hour + 12
              : period === "AM" && hour === 12
              ? 0
              : hour;

          const slotDate = new Date();
          slotDate.setHours(slot24Hr, minute, 0, 0);

          const now = new Date();
          const isToday =
            selectedDate ===
            `${String(now.getDate()).padStart(2, "0")}-${String(
              now.getMonth() + 1
            ).padStart(2, "0")}-${now.getFullYear()}`;
          const isPast = isToday && slotDate <= now;

          return (
            <button
              key={slot}
              onClick={() => {
                if (!isPast) setSelectedTime(slot);
              }}
              disabled={isPast}
              className={`py-2 text-sm 2xl:text-[1vw] sm:text-base rounded-xl border w-full ${
                selectedTime === slot
                  ? "border-purple-500 bg-purple-100 text-purple-600"
                  : isPast
                  ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>

      {/* CTA */}
      <div className="flex justify-center">
        <button
          className={`${
            selectedDate && selectedTime
              ? "bg-teal-500 hover:bg-teal-600 cursor-pointer"
              : "bg-gray-300 cursor-not-allowed"
          } text-white px-6 py-2 rounded w-full 2xl:px-[1.25vw] 2xl:py-[0.5vw] 2xl:rounded-[0.25vw] 
            max-w-[12rem] 2xl:max-w-[13vw] font-bold text-xl 2xl:text-[1.25vw] hover:bg-skyBlue"`}
          onClick={handleNextClick}
          disabled={!selectedDate || !selectedTime}
        >
          Next
        </button>
      </div>
    </div>
  );
}
