"use client";
import { FC, ChangeEvent, InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  placeholder?: string;
  type?: string;
  name: string;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;

  error?: string;
  required?: boolean;
  lefticon?: React.ReactNode;
  righticon?: React.ReactNode;
  onIconClick?: () => void;
  onButtonChange?: () => void;
  labelStyle?: string;
  customClassName?: string;
}

/**
 * InputField component for rendering a labeled input with validation and styling.
 *
 * @param {InputFieldProps} props - Props for the input field.
 * @returns {JSX.Element} The rendered input field component.
 */
export const InputField: FC<InputFieldProps> = ({
  label,
  placeholder,
  type = "text",
  name,
  value,
  onChange,
  error = "",
  required = false,
  lefticon,
  righticon,
  onIconClick,
  labelStyle,
  customClassName,
  onButtonChange,
  ...props
}) => {
  return (
    <div className="my-1">
      {label && (
        <label
          htmlFor={name}
          className={`block text-[1rem] 2xl:text-[1.1vw] 2xl:mb-[0.7rem] text-gray-700 ${labelStyle} font-medium`}
        >
          {label} {required && <span className={"text-red-500"}>*</span>}
        </label>
      )}
      <div className="relative">
        {lefticon && (
          <span
            onClick={onButtonChange}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 z-30 cursor-pointer "
          >
            {lefticon}
          </span>
        )}
        <input
          type={type}
          name={name}
          id={name}
          value={value}
          onChange={onChange}
          onClick={onIconClick}
          placeholder={placeholder}
          className={`w-full 2xl:h-[3vw] p-2 py-2 
  ${lefticon ? "pl-12 2xl:pl-[3vw]" : "pl-4"} 
  ${righticon ? "pr-12 2xl:pr-[3vw]" : "pr-4"} 
  2xl:px-[1vw] border text-[1rem] 2xl:text-[1.1vw] rounded-md ${customClassName} mt-1 focus:outline-none focus:ring2 
  ${error ? "border-[#7a7878]" : "border-[#7a7878]"}`} // change border color based on figma
          required={required}
          {...props}
        />
        {righticon && (
          <span
            onClick={onButtonChange}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 z-30 cursor-pointer"
          >
            {righticon}
          </span>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-[1rem] 2xl:text-[1.1vw] mt-1">
          {error}
        </p>
      )}
    </div>
  );
};
