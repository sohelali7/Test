"use client";

/**
 * Props for the ToggleSwitch component.
 */
interface ToggleSwitchProps {
  /**
   * An array of option labels to be displayed as toggle buttons.
   */
  options: string[];

  /**
   * Currently selected option.
   */
  selected: string;

  /**
   * Callback function triggered when a new option is selected.
   * @param value - The newly selected option.
   */
  onChange: (value: string) => void;

  /**
   * Optional additional CSS classes for the toggle switch container.
   */
  className?: string;
}

/**
 * ToggleSwitch Component
 *
 * A reusable toggle button group that lets users switch between multiple options.
 * Commonly used for switching between views, modes, or filters.
 *
 * @param {ToggleSwitchProps} props - Props to configure the component.
 * @returns {JSX.Element} A toggle switch UI element.
 */
export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  options,
  selected,
  onChange,
  className = "",
}) => {
  return (
    <div
      className={`inline-flex border rounded-lg overflow-hidden text-[1rem] 2xl:text-[1.3vw] font-medium ${className}`}
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={`px-4 2xl:px-[1vw] 2xl:py-[0.7vw] xl:text-[1.1rem] 2xl:text-[1vw] py-[0.6rem] transition duration-200 ${
            selected === option
              ? "bg-teal-400 text-white"
              : "bg-white text-gray-800"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};
