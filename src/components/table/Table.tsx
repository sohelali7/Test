"use client";

import React, { useState, useEffect } from "react";

// Table component props interface
export interface ITableProps<T> {
  headers: string[]; // Array of table headers
  data: T[]; // Array of data to be displayed in the table
  renderCell: (item: T, header: string) => React.ReactNode; // Function to render each cell
  headerStyles?: { [header: string]: string }; // Optional: Custom styles for headers
  sortable?: string[]; // Optional: Which headers are sortable
  variant?: "normal" | "short"; // Table size variant
}

// ✅ Generic Reusable Table Component
export function Table<T>({
  headers,
  data,
  renderCell,
  headerStyles,
  sortable = [],
  variant = "normal",
}: ITableProps<T>): JSX.Element {
  const [sortedColumn, setSortedColumn] = useState<string | null>(
    sortable.length > 0 ? sortable[0] : null
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [sortedData, setSortedData] = useState<T[]>([...data]);

  useEffect(() => {
    if (!sortedColumn) {
      setSortedData([...data]);
      return;
    }

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortedColumn as keyof T] ?? "";
      const bValue = b[sortedColumn as keyof T] ?? "";

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return 0;
    });

    setSortedData(sorted);
  }, [sortedColumn, sortOrder, data]);

  const handleSort = (header: string) => {
    if (!sortable.includes(header)) return;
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
      <table
        className={`min-w-full border border-gray-300 rounded-lg ${
          variant === "short" ? "text-xs" : "text-sm"
        }`}
      >
        {/* Table Header */}
        <thead className="bg-gray-100 border-b">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                onClick={() => handleSort(header)}
                className={`px-3 py-2 text-center select-none font-semibold ${
                  headerStyles?.[header] || ""
                } ${
                  sortable.includes(header)
                    ? "cursor-pointer hover:bg-gray-200"
                    : ""
                }`}
              >
                {header}
                {sortable.includes(header) && sortedColumn === header && (
                  <span className="ml-1">
                    {sortOrder === "asc" ? "▲" : "▼"}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {sortedData.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className={
                rowIndex !== sortedData.length - 1
                  ? "border-b border-gray-200"
                  : ""
              }
            >
              {headers.map((header, colIndex) => (
                <td key={colIndex} className="text-center px-3 py-2">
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
