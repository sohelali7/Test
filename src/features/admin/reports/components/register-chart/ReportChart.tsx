"use client";

import { Dropdown } from "@/components";
import {
  useAdminOrderReportBookingCountQuery,
  useAdminTotalRevenueCountQuery,
} from "@/services";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { useState } from "react";
import { Line, Pie } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export function ReportChart(): JSX.Element {
  // Line chart states
  const [selectedDurationLabel, setSelectedDurationLabel] = useState("1 month");
  const [numeric, setNumeric] = useState(1);

  // Pie chart states
  const [selectedPieDurationLabel, setSelectedPieDurationLabel] =
    useState("1 month");

  // Common duration options
  const durationOptions = ["1 month", "3 months", "6 months", "Year"];
  const durationValueMap: Record<string, number> = {
    "1 month": 1,
    "3 months": 3,
    "6 months": 6,
    Year: 12,
  };

  // API calls
  const { data: RevenueData, totalRevenueCountRefetch } =
    useAdminTotalRevenueCountQuery(String(numeric));
  const {
    data: pieChartData,
    AdminOrderReportBookingCountRefetch: pieChartRefetch,
  } = useAdminOrderReportBookingCountQuery();

  // Handlers
  const handleDurationSelect = (selected: string) => {
    setSelectedDurationLabel(selected);
    const value = durationValueMap[selected];
    setNumeric(value);
    setTimeout(() => {
      totalRevenueCountRefetch();
    }, 200);
  };

  const handlePieSelect = (selected: string) => {
    setSelectedPieDurationLabel(selected);
    setTimeout(() => {
      pieChartRefetch();
    }, 200);
  };

  // 12 Months static array for Last Year
  const allMonths = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Map API data to include missing months as 0
  const lineDataMapped =
    selectedDurationLabel === "Year"
      ? allMonths.map((month) => {
          const monthData = RevenueData?.find((item) => item.month === month);
          return {
            month,
            buyer: monthData?.buyer || 0,
            seller: monthData?.seller || 0,
            totalRevenue: monthData?.totalRevenue || 0,
          };
        })
      : RevenueData || [];

  // Total Revenue
  const total = lineDataMapped
    ? lineDataMapped
        .map((item) => Number(item.totalRevenue) || 0)
        .reduce((acc, val) => acc + val, 0)
    : 0;

  // Line chart data
  const lineData = {
    labels: lineDataMapped.map((item) => item.month),
    datasets: [
      {
        label: "Buyer",
        data: lineDataMapped.map((item) => item.buyer),
        borderColor: "#3E00C2",
        backgroundColor: "#3E00C2",
        tension: 0.5,
        pointRadius: 6,
        pointStyle: "circle",
      },
      {
        label: "Seller",
        data: lineDataMapped.map((item) => item.seller),
        borderColor: "#08D110",
        backgroundColor: "#08D110",
        tension: 0.5,
        pointRadius: 6,
        pointStyle: "circle",
      },
    ],
  };

  // Pie chart data
  const pieData = {
    labels: ["Order", "Booking"],
    datasets: [
      {
        label: "Orders vs Bookings",
        data: pieChartData
          ? [pieChartData.orders, pieChartData.bookings]
          : [0, 0],
        backgroundColor: ["#3E00C2", "#08D110"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="flex flex-col xl:flex-row gap-4">
      {/* Line Chart Container */}
      <div className="h-[23rem] 2xl:w-[50vw] 2xl:h-[25vw] p-4 bg-white shadow-lg rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h2 className="text-[1.5rem] 2xl:text-[1.5vw] font-bold">
              AED {total}
            </h2>
            <p className="text-[1rem] 2xl:text-[1.3vw] font-semibold">
              Total Revenue
            </p>
          </div>
          <div className="w-[10rem] 2xl:w-[8vw]">
            <Dropdown
              options={durationOptions}
              placeholder={selectedDurationLabel}
              onSelect={handleDurationSelect}
              selected={selectedDurationLabel}
              className="w-[200px]"
            />
          </div>
        </div>

        <div className="w-full md:w-[40rem] xl:w-[42rem] lg:h-[15rem] 2xl:w-[48vw] 2xl:h-[15vw] 2xl:text-[2vw]">
          <Line
            data={lineData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  display: true,
                  position: "top",
                  labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                    font: { size: 18 },
                  },
                },
              },
              scales: {
                x: { ticks: { font: { size: 18 } } },
                y: { ticks: { font: { size: 18 } } },
              },
            }}
          />
        </div>
      </div>

      {/* Pie Chart Container */}
      <div className="xl:w-[20rem] lg:h-[22rem] 2xl:w-[48vw] 2xl:h-[25vw] p-4 bg-white shadow-lg rounded-lg">
        <div className="flex justify-between items-center pt-4 2xl:pt-[1vw]">
          <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold">
            Order & Booking
          </h2>
          <div className="w-[8rem] 2xl:w-[8vw]">
            <Dropdown
              options={durationOptions}
              placeholder={selectedPieDurationLabel}
              onSelect={handlePieSelect}
              selected={selectedPieDurationLabel}
              className="w-[200px]"
            />
          </div>
        </div>

        <div className="flex justify-center items-center h-[15rem] 2xl:h-[20vw] gap-5">
          <div className="w-[15rem] h-[15rem] 2xl:w-[15vw] 2xl:h-[15vw]">
            <Pie
              data={pieData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: true,
                    position: "right",
                    labels: {
                      usePointStyle: true,
                      pointStyle: "circle",
                      font: { size: 18 },
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
