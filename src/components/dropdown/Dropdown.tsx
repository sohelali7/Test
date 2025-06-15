"use client";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface IDropdownProps {
  /**
   * Array of options to display in the dropdown.
   */
  options: string[];
  /**
   * Placeholder text for the dropdown.
   */
  placeholder?: string;
  /**
   * Callback function triggered when an option is selected.
   * @param value - The selected value from the dropdown.
   */
  onSelect: (value: string) => void;
}

export const Dropdown: React.FC<IDropdownProps> = ({
  options,
  placeholder = "Select an option",
  onSelect,
  
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  /**
   * Toggles the dropdown's visibility.
   */
  const toggleDropdown = () => setIsOpen(!isOpen);

  /**
   * Handles the selection of an option.
   * @param value - The selected option value.
   */
  const handleSelect = (value: string) => {
    setSelected(value);
    onSelect(value);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block w-full">
      {/* Dropdown Button */}
      <button
        className="w-full px-4 py-2 2xl:py-[0.7vw] text-left border rounded-lg bg-gray-100 mt-2 flex justify-between items-center text-[1rem] 2xl:text-[1vw]"
        onClick={toggleDropdown}
      >
        <span>{selected || placeholder}</span>
        {isOpen ? (
          <FaChevronUp className="text-[#9da4bf]" />
        ) : (
          <FaChevronDown className="text-[#000]" />
        )}
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <ul className="absolute w-full mt-2 bg-goldenlite rounded-lg shadow-md z-10 h-[10rem] overflow-y-scroll scroll-smooth ">
          {options?.map((option, index) => (
            <li
              key={index}
              className="px-4 py-2 cursor-pointer bg-white text-[1rem] 2xl:text-[1vw]"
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
