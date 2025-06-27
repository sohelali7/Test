"use client";
import React, { useEffect, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface IDropdownProps {
  options: string[];
  placeholder?: string;
  onSelect: (value: string) => void;
  selected?: string; // Optional selected prop for prefill
}

export const Dropdown: React.FC<IDropdownProps> = ({
  options,
  placeholder = "Select an option",
  onSelect,
  selected,
}) => {
  const [internalSelected, setInternalSelected] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  // Pre-fill selected value from props
  useEffect(() => {
    if (selected) {
      setInternalSelected(selected);
    }
  }, [selected]);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (value: string) => {
    setInternalSelected(value);
    onSelect(value);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block w-full">
      <button
        type="button"
        className="w-full 2xl:h-[3vw] px-4 py-2 2xl:py-[0.7vw] text-left border rounded-lg bg-gray-100 mt-2 flex justify-between items-center text-[1rem] 2xl:text-[1vw]"
        onClick={toggleDropdown}
      >
        <span>{internalSelected || placeholder}</span>
        {isOpen ? (
          <FaChevronUp className="text-[#9da4bf]" />
        ) : (
          <FaChevronDown className="text-[#000]" />
        )}
      </button>

      {isOpen && (
        <ul className="absolute w-full mt-2 bg-goldenlite rounded-lg shadow-md z-10 h-[10rem] overflow-y-scroll scroll-smooth">
          {options?.map((option, index) => (
            <li
              key={index}
              className={`px-4 py-2 cursor-pointer bg-white text-[1rem] 2xl:text-[1.2vw] ${
                internalSelected === option ? "bg-purple-100" : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
