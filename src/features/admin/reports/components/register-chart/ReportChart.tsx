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
        // borderRadius: 999,
        data: [60, 90, 50, 30, 90, 50], // Buyer data
        borderColor: "#4C1D95", // Line color
        backgroundColor: "#4C1D95",
        tension: 0.4, // Smooth curve
        // pointStyle: "circle", // Full rounded bar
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
    <div className="flex flex-col xl:flex-row gap-4 ">
      {/* Line Chart Container */}
      {/* Line Chart Container */}
      <div className="h-[22rem] 2xl:w-[50vw] 2xl:h-[25vw] p-4 bg-white shadow-lg rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h2 className="text-[1.5rem] 2xl:text-[1.5vw] font-bold">
              AED 102.5M
            </h2>
            <p className="text-gray-500 text-[1.3rem] 2xl:text-[1.3vw]">
              Total Revenue
            </p>
          </div>
          <select className="border border-gray-300 rounded px-2 py-1 text-[1rem] 2xl:text-[1.1vw]">
            <option>6 months</option>
            <option>12 months</option>
            <option>Yearly</option>
          </select>
        </div>

        <div className="w-full md:w-[40rem] xl:w-[42rem] lg:h-[15rem] 2xl:w-[48vw] 2xl:h-[15vw] 2xl:text-[2vw]">
          {/* Render the Line Chart */}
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
                  },
                },
              },
            }}
          />
        </div>
      </div>

      {/* Pie Chart Container */}
      <div className="xl:w-[20rem] lg:h-[22rem] 2xl:w-[48vw] 2xl:h-[25vw] p-4 bg-white shadow-lg rounded-lg">
        <div className="flex justify-between items-center ">
          <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold">
            Order & Booking
          </h2>
          <select className="border border-gray-300 rounded px-2 py-1 text-[1rem] 2xl:text-[1.1vw]">
            <option>This month</option>
            <option>Last month</option>
            <option>Yearly</option>
          </select>
        </div>

        <div className="flex justify-center items-center h-[15rem] 2xl:h-[20vw] gap-5">
          {/* Pie Chart */}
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
