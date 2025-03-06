"use client";
import React, { useState, useEffect } from "react";

/**
 * Props for the Table component.
 */
export interface TableProps<T> {
  /** Array of column headers */
  headers: string[];
  /** Array of data objects to display in the table */
  data: T[];
  /** Function to render each cell based on data and header */
  renderCell: (item: T, header: string) => React.ReactNode;
  /** Optional styles or classes for specific headers */
  headerStyles?: { [header: string]: string };
  /** Optional: Define which columns should be sortable */
  sortable?: string[];
}

/**
 * Table component renders a dynamic table with customizable headers and rows.
 *
 * @template T - Type of the data displayed in the table.
 * @param {TableProps<T>} props - Props for the Table component.
 * @returns {JSX.Element} The rendered Table component.
 */
export function Table<T>({
  headers,
  data,
  renderCell,
  headerStyles,
  sortable = [],
}: TableProps<T>): JSX.Element {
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
      const aValue = a[sortedColumn as keyof T];
      const bValue = b[sortedColumn as keyof T];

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
    <div className="table-container overflow-x-auto rounded-xl">
      <table className="min-w-full border-lightGray rounded-lg">
        <thead className="bg-golden border-b-2 border-lightGray">
          <tr>
            {headers?.map((header, index) => (
              <th
                key={index}
                onClick={() => handleSort(header)}
                className={`px-4 py-3 text-center text-[1rem] bg-gray-200 select-none 2xl:text-[1.2vw] 2xl:py-[1.5vw] sm:text-base ${
                  headerStyles?.[header] || ""
                } ${sortable.includes(header) ? "hover:bg-gray-200" : ""}`}
              >
                {header}{" "}
                {sortable.includes(header) &&
                  (sortedColumn === header
                    ? sortOrder === "asc"
                      ? "▲"
                      : "▼"
                    : "▲")}
              </th>
            ))}
          </tr>
        </thead>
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
                  className="text-center px-4 py-3 text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw]"
                >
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
