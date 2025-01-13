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
        className="w-full px-4 py-2 text-left border border-[#F4DF83] bg-transparent flex justify-between items-center"
        onClick={toggleDropdown}
      >
        <span>{selected || placeholder}</span>
        {isOpen ? (
          <FaChevronUp className="text-[#F4DF83]" />
        ) : (
          <FaChevronDown className="text-[#F4DF83]" />
        )}
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <ul className="absolute w-full mt-2 bg-goldenlite border border-[#F4DF83] rounded-md shadow-md z-10">
          {options?.map((option, index) => (
            <li
              key={index}
              className="px-4 py-2 cursor-pointer"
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
