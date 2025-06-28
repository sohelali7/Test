"use client";

import { useAdminOrderReportBookingCountQuery } from "@/services";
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

// Component definition
export function ReportChart(): JSX.Element {
  const { data } = useAdminOrderReportBookingCountQuery();

  // Line chart dataset configuration
  const lineData = {
    labels: ["FEB", "MAR", "APR", "MAY", "JUN", "JUL"], // X-axis labels
    datasets: [
      {
        label: "Buyer (Blue)",
        data: [60, 90, 50, 30, 90, 50], // Buyer data
        borderColor: "#4C1D95", // Line color
        backgroundColor: "#4C1D95",
        tension: 0.4, // Smooth curve
      },
      {
        label: "Seller (Green)",
        data: [30, 50, 90, 60, 50, 90, 100], // Seller data
        borderColor: "#16A34A",
        backgroundColor: "#16A34A",
        tension: 0.4,
      },
    ],
  };

  const pieData = {
    labels: ["Order", "Booking"],
    datasets: [
      {
        label: "Orders vs Bookings",
        data: data ? [data.orders, data.bookings] : [0, 0], // Values for order and booking
        backgroundColor: ["#4C1D95", "#16A34A"], // Pie slice colors
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="flex flex-row">
      {/* Line Chart Container */}
      <div className="w-full h-[21rem] p-4 bg-white shadow-lg rounded-lg">
        <h2 className="text-[2vw] font-bold">AED 102.5M</h2>
        <p className="text-gray-500">Total Revenue</p>
        <div className=" w-full h-[15rem] mt-4">
          {/* Render the Line Chart */}
          <Line
            data={lineData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: true,
                  position: "top" as const,
                },
              },
            }}
          />
        </div>
      </div>

      {/* Pie Chart Container */}
      <div
        className="w-[20.9rem] h-[21rem]  p-4
       bg-white shadow-lg rounded-lg ml-4"
      >
        <h2 className="text-[2vw] font-semibold mb-2 flex justify-center">
          Order & Booking
        </h2>
        <div className="h-[15rem]">
          {/* Render the Pie Chart */}
          <Pie
            data={pieData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: true,
                  position: "bottom" as const,
                },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
