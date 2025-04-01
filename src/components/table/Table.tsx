"use client"; // Specifies that this is a Client Component in Next.js

import React, { useState, useEffect } from "react";

// Table component props interface
export interface TableProps<T> {
  headers: string[]; // Array of table headers
  data: T[]; // Array of data to be displayed in the table
  renderCell: (item: T, header: string) => React.ReactNode; // Function to render each cell
  headerStyles?: { [header: string]: string }; // Custom styles for headers
  sortable?: string[]; // Array of headers that are sortable
  variant?: "normal" | "short"; // Table variant (normal or short)
}

// Table component that can be used for generic data rendering
export function Table<T>({
  headers,
  data,
  renderCell,
  headerStyles,
  sortable = [],
  variant = "normal",
}: TableProps<T>): JSX.Element {
  // State: Tracks which column is being sorted
  const [sortedColumn, setSortedColumn] = useState<string | null>(
    sortable.length > 0 ? sortable[0] : null
  );

  // State: Sorting order (ascending or descending)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // State: Stores sorted data
  const [sortedData, setSortedData] = useState<T[]>([...data]);

  // Effect: Sorts data whenever the sorting column or order changes
  useEffect(() => {
    if (!sortedColumn) {
      setSortedData([...data]);
      return;
    }

    // Sorting logic
    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortedColumn as keyof T] ?? "";
      const bValue = b[sortedColumn as keyof T] ?? "";

      // If values are numbers, sort numerically
      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      // If values are strings, sort lexicographically
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      return 0;
    });

    // Update sorted data
    setSortedData(sorted);
  }, [sortedColumn, sortOrder, data]);

  // Handles sorting when a header is clicked
  const handleSort = (header: string) => {
    if (!sortable.includes(header)) return; // Do nothing if column is not sortable
    setSortOrder((prev) =>
      sortedColumn === header ? (prev === "asc" ? "desc" : "asc") : "asc"
    );
    setSortedColumn(header);
  };

  return (
    <div
      className={`table-container overflow-x-auto rounded-xl ${
        variant === "short" ? "text-xs" : "text-sm"
      }`}
    >
      {/* Table */}
      <table
        className={`min-w-full border-lightGray rounded-lg ${
          variant === "short" ? "text-xs" : "text-sm"
        }`}
      >
        {/* Table Header */}
        <thead className="bg-golden border-b-2 border-lightGray">
          <tr>
            {headers?.map((header, index) => (
              <th
                key={index}
                onClick={() => handleSort(header)} // Click to trigger sorting
                className={`px-3 py-2 text-center select-none ${
                  headerStyles?.[header] || ""
                } ${
                  sortable.includes(header) ? "cursor-pointer hover:bg-gray-300" : "bg-gray-200"
                } ${variant === "short" ? "py-2 text-[1rem] 2xl:text-[1.2vw]" : "py-3 text-[1rem] 2xl:text-[1.2vw]"}`}
              >
                {header}{" "}
                {/* Show sorting icon if column is sortable */}
                {sortable.includes(header) && sortedColumn === header && (
                  <span className="inline-block ml-1 text-[1rem] 2xl:text-[1.2vw]">
                    {sortOrder === "asc" ? "▲" : "▼"}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {sortedData?.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className={`${
                rowIndex !== sortedData?.length - 1
                  ? "border-b-2 border-lightGray"
                  : ""
              }`}
            >
              {headers?.map((header, colIndex) => (
                <td
                  key={colIndex}
                  className={`text-center px-3 ${
                    variant === "short" ? "py-2 text-[1rem] 2xl:text-[1.2vw]" : "py-3 text-[1rem] 2xl:text-[1.2vw]"
                  }`}
                >
                  {/* Call render function to display cell content */}
                  {renderCell(item, header)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
