"use client";
import React, { useEffect, useRef, useState, ReactNode } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface IDropdownProps {
  options: string[];
  placeholder?: string;
  onSelect: (value: string) => void;
  selected?: string;
  className?: string;
  leftIcon?: ReactNode;
}

export const Dropdown: React.FC<IDropdownProps> = ({
  options,
  placeholder = "Select an option",
  onSelect,
  selected,
  className = "",
  leftIcon,
}) => {
  const [internalSelected, setInternalSelected] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selected) {
      setInternalSelected(selected);
    }
  }, [selected]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (value: string) => {
    setInternalSelected(value);
    onSelect(value);
    setIsOpen(false);
  };

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={dropdownRef}
      className={`relative inline-block w-full ${className}`}
    >
      <button
        type="button"
        className={`
          w-full 2xl:h-[3.8vw] py-2 2xl:py-[0.7vw] text-left 
          border rounded-lg bg-white flex justify-between items-center 
          text-[1rem] 2xl:text-[1vw] relative z-10 px-4 gap-2 text-nowrap
          ${leftIcon ? "pl-10" : "pl-4"}
        `}
        onClick={toggleDropdown}
      >
        {leftIcon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10 ">
            {leftIcon}
          </div>
        )}

        <span className={`${leftIcon ? "ml-1 2xl:pl-[2vw]" : "pl-0"}`}>
          {internalSelected || placeholder}
        </span>

        {isOpen ? (
          <FaChevronUp className="text-[#9da4bf] z-10" />
        ) : (
          <FaChevronDown className="text-[#000] z-10" />
        )}
      </button>

      {isOpen && (
        <ul
          className="absolute w-full mt-2 bg-goldenlite rounded-lg shadow-md 
    z-[1000] h-[6rem] 2xl:h-[10vw] leading-5 2xl:leading-[2vw]
    overflow-y-scroll scroll-smooth"
        >
          {options?.map((option, index) => (
            <li
              key={index}
              className={`px-4 py-2 cursor-pointer bg-white text-[1rem] text-nowrap 2xl:text-[1.2vw] ${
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
