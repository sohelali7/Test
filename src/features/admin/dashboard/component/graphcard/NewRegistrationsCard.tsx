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
import { useAdminNewRegistrationCountQuery } from "@/services";
import { useRouter } from "next/navigation";

// Register required chart elements
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

// Component to render new registration bar chart
export function NewRegistrationsCard() {
  const router = useRouter();
  // Track index of hovered bar for active styling
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const {
    data: newRegistrationData,
    isError,
    isLoading,
  } = useAdminNewRegistrationCountQuery();
  const hasNoData = newRegistrationData?.length === 0;

  if (isLoading) return <p>Loading data...</p>;
  if (isError) return <p className="text-red-500">Error fetching data</p>;
  if (hasNoData) return <p>No registrations found.</p>;

  const handlenavigate = () => {
    router.push("/admin/manage-users");
  };

  // Format labels using short month names from dates
  const labels = newRegistrationData?.map((d) =>
    new Date(d.date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
    })
  );

  // Define bar chart data
  const data: ChartData<"bar"> = {
    labels,
    datasets: [
      {
        label: "Registrations",
        data: newRegistrationData?.map((d) => d.count) || [],
        // Highlight active bar in purple, others in gray
        backgroundColor: newRegistrationData?.map((_, i) =>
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
          callback: (value) => `${value}`, // add AED prefix
          font: { size: 16 },
        },
        beginAtZero: true,
        grid: { drawTicks: false },
      },
    },
    plugins: {
      tooltip: {
        callbacks: {
          // Correct place for `title`
          title: (tooltipItems) => {
            const index = tooltipItems[0].dataIndex;
            const dateStr = newRegistrationData?.[index]?.date;
            if (!dateStr) return "No date";
            const date = new Date(dateStr);
            return date.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            });
          },
          // ✅ Tooltip label
          label: (context) => `${context.raw}`,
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
      <Button
        onClick={handlenavigate}
        title="Details"
        customeclass="mt-6 w-full bg-purple-100
       text-purple-700 font-medium py-2 rounded-xl
        hover:bg-purple-200 transition"
      />
    </div>
  );
}
