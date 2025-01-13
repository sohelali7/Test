import React, { ButtonHTMLAttributes, ReactNode } from "react";
import { IconType } from "react-icons";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "primary-outline"
    | "secondary"
    | "secondary-outline"
    | "danger"
    | "danger-outline"
    | "blue"
    | "blue-outline";
  isLoading?: boolean;
  title?: string; // Button label text
  leftIcon?: IconType; // Left icon prop (optional)
  rightIcon?: IconType; // Right icon prop (optional)
  actionIcon?: ReactNode;
  width?: "w-auto" | "w-full"; // New prop for width control
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  isLoading = false,
  disabled,
  title,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  actionIcon: actionIcon,
  width = "w-auto", // Default width is 'w-auto'
  ...props
}) => {
  // Map variant to Tailwind CSS classes
  const variantClasses = {
    primary: "bg-backgroundlinear text-black",
    "primary-outline":
      "border border-black text-black hover:bg-black hover:text-white",
    secondary: "bg-gray-500 text-white hover:bg-gray-600",
    "secondary-outline":
      "border border-gray-500 text-gray-500 hover:bg-gray-500 hover:text-white",
    danger: "bg-red-500 text-white hover:bg-red-600",
    "danger-outline":
      "border border-red-500 text-red-500 hover:bg-red-500 hover:text-white",
    blue: "bg-blue-500 text-white hover:bg-blue-600",
    "blue-outline":
      "border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white",
  };

  return (
    <button
      className={`px-8 2xl:px-[2vw] py-2 2xl:py-[0.5vw]  flex items-center justify-center space-x-2 ${width} ${
        variantClasses[variant]
      } ${disabled || isLoading ? "opacity-50 cursor-not-allowed" : " "}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin border-2 border-current border-r-transparent rounded-full w-4 h-4 inline-block"></span>
      ) : (
        <>
          {LeftIcon && <LeftIcon className="w-4 2xl:w-[1vw] h-4 2xl:h-[1vw] " />}
          {title && <span className=" text-[1rem] 2xl:text-[1vw] whitespace-nowrap">{title}</span>}
          {RightIcon && <RightIcon className="w-4 2xl:w-[1vw] h-4 2xl:h-[1vw]" />}
          {actionIcon && actionIcon}
        </>
      )}
    </button>
  );
};
