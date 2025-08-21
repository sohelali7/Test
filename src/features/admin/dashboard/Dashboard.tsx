"use client";
// Importing dashboard count and recent orders list components from the same folder
import { DashboardCountCard } from "@/components";
import { OrderManagement, Registrations } from "./component";
import { NewRegistrationsCard } from "./component/graphcard";
import {
  CoinsIcons,
  OrdersIcon,
  TotalIcon,
  TotalIcons,
} from "@/features/icons";
import { ReactNode } from "react";
import { useAdminDashboardCountQuery, useAuthStore } from "@/services";
interface IStat {
  label: string;
  value: number | string;
  color?: string;
  icon: ReactNode;
}

export function AdminDashBoard() {
  const { data: dashboardData } = useAdminDashboardCountQuery();
  const { activeSession } = useAuthStore();
  const user = activeSession?.user;

  // AdminDashBoard Component
  const stats: IStat[] = [
    {
      label: "Total Users",
      value: `${dashboardData?.totalUsers ?? 0}`,
      color: "cardGreen",
      icon: <TotalIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Revenue",
      value: dashboardData?.totalRevenue ?? 0,
      color: "cardGreen",
      icon: <CoinsIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Order",
      value: dashboardData?.totalOrders ?? 0,
      color: "cardGreen",
      icon: <OrdersIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Sellers",
      value: dashboardData?.activeSellers ?? 0,
      color: "cardGreen",
      icon: <TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
  ];
  return (
    <div className=" bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] h-full">
      {/* heading title  */}
      <div>
        <h1 className="text-[1rem] md:text-[1.4rem] 2xl:text-[1.4vw] font-bold capitalize ">
          Welcome Back {user?.name}
        </h1>
        <p className="text-[1.1rem]  md:text-[1.5rem] 2xl:text-[1.5vw] font-medium text-textgraycolor">
          Welcome to Admin Dashboard
        </p>
      </div>

      {/* Stats Cards */}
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

      <div className="flex xl:flex-row flex-col mt-4 2xl:mt-[1.2vw] gap-[1rem]">
        <div>
          <NewRegistrationsCard />
        </div>

        {/* DashboardCount displays total counts like users, sales, orders, etc. */}
        <div>
          <Registrations />
        </div>
      </div>

      {/* RecentOrdersList displays a list of the most recent orders */}
      <OrderManagement />
    </div>
  );
}
