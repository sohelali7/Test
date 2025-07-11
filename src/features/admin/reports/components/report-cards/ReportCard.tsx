"use client";

// Import necessary components and icons
import { DashboardCountCard } from "@/components";
import {
  CoinsIcons,
  ManageUserIcon,
  OrdersIcon,
  TotalIcons,
} from "@/features/icons";

import { ReactNode } from "react";
import { useAdminReportCountQuery } from "@/services";

// Define the structure of each stat card
interface IStat {
  label: string; // Title (e.g., "Total Sales")
  value: number | string; // Numeric or formatted value to show
  color?: string; // Background or accent color
  icon: ReactNode; // Icon component
}

// Main component
export function ReportCard() {
  // Call the API hook to fetch admin dashboard count data
  const { data } = useAdminReportCountQuery();

  // Create an array of stats using the fetched data
  const stats: IStat[] = [
    {
      label: "Active Vendors",
      value: `${data?.activeVendors ?? 0}`, // Add dollar sign and fallback
      color: "cardGreen",
      icon: <ManageUserIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Refunds Processed",
      value: data?.refundsProcessed ?? 0,
      color: "cardGreen",
      icon: <CoinsIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Orders Completed",
      value: data?.ordersCompleted ?? 0,
      color: "cardGreen",
      icon: <OrdersIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Sales",
      value: data?.totalSales ?? 0,
      color: "cardGreen",
      icon: <TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
  ];

  // Return the cards in a responsive grid
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 2xl:gap-[1vw] mt-2 2xl:mt-[1.5vw]">
      {stats.map((stat, i) => (
        <DashboardCountCard
          key={i}
          id={i}
          label={stat.label}
          value={stat.value}
          color={stat.color}
          icon={stat.icon}
        />
      ))}
    </div>
  );
}
