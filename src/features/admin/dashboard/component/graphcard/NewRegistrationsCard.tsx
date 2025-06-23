"use client";

import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  ChartOptions,
  ChartData,
} from "chart.js";
import { Button } from "@/components";

// Register required chart elements
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

// Interface to define shape of registration data
interface IRegistrationData {
  value: number;
  date: string;
}

// Sample mock registration data
const registrationData: IRegistrationData[] = [
  { value: 55, date: "2025-01-15" },
  { value: 90, date: "2025-02-12" },
  { value: 60, date: "2025-03-05" },
  { value: 100, date: "2025-04-22" },
  { value: 95, date: "2025-05-19" },
  { value: 40, date: "2025-06-11" },
  { value: 30, date: "2025-07-20" },
];

// Component to render new registration bar chart
export function NewRegistrationsCard() {
  // Track index of hovered bar for active styling
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Format labels using short month names from dates
  const labels = registrationData.map((d) =>
    new Date(d.date).toLocaleString("en-US", { month: "short" })
  );

  // Define bar chart data
  const data: ChartData<"bar"> = {
    labels,
    datasets: [
      {
        label: "Registrations",
        data: registrationData.map((d) => d.value),
        // Highlight active bar in purple, others in gray
        backgroundColor: registrationData.map((_, i) =>
          i === activeIndex ? "#7C3AED" : "#E5E7EB"
        ),
        borderRadius: 8,
        barThickness: 20, // bar width
      },
    ],
  };

  // Chart config options
  const options: ChartOptions<"bar"> = {
    maintainAspectRatio: false,
    responsive: true,
    // Highlight bar on hover
    onHover: (event, chartElements) => {
      if (chartElements.length > 0) {
        setActiveIndex(chartElements[0].index);
      } else {
        setActiveIndex(null);
      }
    },
    scales: {
      x: {
        ticks: { font: { size: 16 } },
        grid: { display: false },
      },
      y: {
        ticks: {
          callback: (value) => `AED${value}`, // add AED prefix
          font: { size: 16 },
        },
        beginAtZero: true,
        grid: { drawTicks: false },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          // Custom tooltip title with full date
          title: (tooltipItems) => {
            const index = tooltipItems[0].dataIndex;
            const date = new Date(registrationData[index].date);
            return date.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            });
          },
          // Tooltip label showing $value
          label: (context) => `AED${context.raw}`,
        },
        backgroundColor: "#fff",
        titleColor: "#000",
        bodyColor: "#555",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        titleFont: { weight: "bold" },
        bodyFont: { size: 12 },
        padding: 10,
      },
      // Hide chart legend
      legend: { display: false },
    },
  };

  return (
    <div className="w-full p-4 bg-white rounded-2xl shadow-md 2xl:w-[20vw] 2xl:h-[25vw]">
      {/* Card Heading */}
      <h2 className="text-center text-[1rem] 2xl:text-[1.2vw] font-semibold text-gray-900 mb-6">
        New Registrations
      </h2>

      {/* Bar Chart Area */}
      <div className="w-full h-64 2xl:h-[15vw]">
        <Bar data={data} options={options} />
      </div>

      {/* Optional Details Button */}
      <Button title="Details" customeclass="mt-6 w-full bg-purple-100
       text-purple-700 font-medium py-2 rounded-xl
        hover:bg-purple-200 transition"/>
        
      
    </div>
  );
}
