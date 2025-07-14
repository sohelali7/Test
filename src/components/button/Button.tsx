import React, { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "primary-outline"
    | "secondary"
    | "secondary-outline"
    | "danger"
    | "danger-outline"
    | "blue"
    | "blue-outline"
    | "teal"
    | "teal-outline"
    | "white-outline"
    | "white"
    | "purple" // Added purple variant
    | "CustomBtn"
    | "CouponBtn"
    | "purpleOutline"
    | "skyBlue"
    | "btnbackgroundpurple";
  // |"CustomBtn-outline";
  isLoading?: boolean;
  title?: string; // Button label text
  leftIcon?: ReactNode; // Left icon prop (optional)
  rightIcon?: ReactNode; // Right icon prop (optional)
  actionIcon?: ReactNode; // For additional actions
  widthClass?: string; // Tailwind class for width
  heightClass?: string; // Tailwind class for height
  isIconOnly?: boolean; // Flag for icon-only buttons
  customeclass: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  isLoading = false,
  disabled,
  title,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  actionIcon: ActionIcon,
  customeclass = "",
  widthClass = "w-auto", // Default width
  heightClass = "h-auto", // Default height
  isIconOnly = false,
  ...props
}) => {
  // Map variant to Tailwind CSS classes
  const variantClasses = {
    primary: "bg-backgroundlinear text-black",
    "primary-outline":
      "border border-black text-black hover:bg-black hover:text-white",
    secondary: "bg-gray-500 text-white hover:bg-gray-600",
    "secondary-outline":
      "border border-gray-500 text-gray-500 hover:bg-gray-500",

    danger: "bg-red-500 text-white hover:bg-red-600",
    "danger-outline":
      "border border-red-500 text-red-500 hover:bg-red-500 hover:text-white",
    blue: "bg-blue-500 text-white hover:bg-blue-600",
    "blue-outline": "border border-blue-500 text-blue-500 hover:bg-blue-500 ",
    teal: "bg-teal-500 text-white hover:bg-teal-600 ",
    "teal-outline": "border border-teal-500 text-teal-500 hover:bg-teal-500  ",
    "white-outline": "border border-white text-white hover:text-teal-500",
    purple: "bg-purple-500 text-white hover:bg-purple-600",

    btnbackgroundpurple: "bg-purple-200 text-purple-500 hover:bg-purple-300",

    skyBlue: "bg-skyBlue text-white hover:bg-skyBlue",
    purpleOutline:
      "bg-white text-customLightPurple border-2 border-customLightPurple rounded-xl ",
    CustomBtn:
      "bg-white border border-gray-300 text-gray-700 hover:border-gray-500 ",
    CouponBtn: "bg-[#333333] border border-[#333333] text-white",
    white: "bg-white text-customLightPurple ",
  };

  return (
    <button
      className={`flex items-center justify-center rounded-md 
       ${widthClass} ${heightClass} ${
        isIconOnly ? "p-2" : "2xl:px-[1vw] 2xl:py-[1vw] px-4 py-2"
      } space-x-2 ${variantClasses[variant]} ${
        disabled || isLoading ? "opacity-50 cursor-not-allowed" : ""
      } ${customeclass}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin border-2 border-current border-r-transparent rounded-full w-4 h-4 inline-block"></span>
      ) : (
        <>
          {LeftIcon && (
            <span className="flex items-center justify-center w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] text-current">
              {LeftIcon}
            </span>
          )}
          {!isIconOnly && title && (
            <span className="text-[1rem] 2xl:text-[1.2vw] font-medium text-nowrap">
              {title}
            </span>
          )}
          {RightIcon && (
            <span className="flex items-center justify-center w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw] text-current">
              {RightIcon}
            </span>
          )}
          {ActionIcon && ActionIcon}
        </>
      )}
    </button>
  );
};
