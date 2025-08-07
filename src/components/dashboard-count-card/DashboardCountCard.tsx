import React, { ReactNode } from "react";

//interface for props data
interface IDataProps {
  id: number;
  icon: ReactNode;
  label: string;
  value: number | string;
  color?: string;
}

/**
 * `DashboardCountCard` component displays a card with an icon, label, and value.
 * 
 * This card is typically used in dashboards to show statistics or summary data.
 * It is styled dynamically based on the provided color and can display different icons, labels, and values.
 * 
 * - The properties passed to the `DashboardCountCard` component.
 * - The rendered dashboard card.
 */

export const DashboardCountCard = ({
  id,
  label,
  value,
  color,
  icon,
}: IDataProps) => {
  return (
    <div
      key={id}
      className={`bg-${color} text-white p-4 2xl:p-[1.2vw] rounded-lg shadow-md flex  items-center card-image gap-[1rem]`}
    >
       {/* Icon section */}
      <span className="backdrop-blur-sm bg-white/20 p-[0.5rem] 2xl:p-[0.5vw] rounded-md">
        {icon}
      </span>
      <div>
     {/* Text content section */}
        <p className="text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2vw] font-bold ">{label}</p>
        <p className="text-[0.9rem] xl:text-[1.2rem] 2xl:text-[1.4vw] font-semibold">{value}</p>
      </div>
    </div>
  );
};
