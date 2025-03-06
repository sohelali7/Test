import React, { ReactNode } from "react";

interface IDataProps {
  id: number;
  icon: ReactNode;
  label: string;
  value: string;
  color?: string;
}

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
      <span className="backdrop-blur-sm bg-white/20 p-[0.5rem] 2xl:p-[0.5vw] rounded-md">
        {icon}
      </span>
      <div>
        {" "}
        <p className="text-[0.8rem] xl:text-[1rem] 2xl:text-[1.2vw]">{label}</p>
        <p className="text-[0.9rem] xl:text-[1.2rem] 2xl:text-[1.4vw] font-semibold">{value}</p>
      </div>
    </div>
  );
};
