"use client";
// Importing dashboard count and recent orders list components from the same folder
import { DashboardCountCard } from "@/components";
import {
  CoinsIcons,
  OngoingIcon,
  OrdersIcon,
  TotalIcons,
} from "@/features/icons";
import { ReactNode } from "react";
import { useAdminReportCountQuery } from "@/services";
interface IStat {
  label: string;
  value: number | string;
  color?: string;
  icon: ReactNode;
}
export function ReportCard() {
  const { data } = useAdminReportCountQuery();
  console.log("->>>>>>>>>>>>>>>>>",data)
  // Admin report  Component - Main report view for admin
  const stats: IStat[] = [
    {
      label: "Active Vendors",
      value: `$${data?.activeVendors?? 0}`,
      color: "cardGreen",
      icon: <CoinsIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Refunds Processed",
      value: data?.refundsProcessed ?? 0,
      color: "cardGreen",
      icon: <TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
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
      icon: <OngoingIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
  ];
  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-4 2xl:gap-[1vw] mt-2 2xl:mt-[1.5vw]">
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
