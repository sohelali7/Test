"use client";
import React, { useState, useEffect } from "react";

export interface TableProps<T> {
  headers: string[];
  data: T[];
  renderCell: (item: T, header: string) => React.ReactNode;
  headerStyles?: { [header: string]: string };
  sortable?: string[];
  variant?: "normal" | "short";
}

export function Table<T>({
  headers,
  data,
  renderCell,
  headerStyles,
  sortable = [],
  variant = "normal",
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
        className={`min-w-full border-lightGray rounded-lg ${
          variant === "short" ? "text-xs" : "text-sm"
        }`}
      >
        <thead className="bg-golden border-b-2 border-lightGray">
          <tr>
            {headers?.map((header, index) => (
              <th
                key={index}
                onClick={() => handleSort(header)}
                className={`px-3 py-2 text-center select-none ${
                  headerStyles?.[header] || ""
                } ${
                  sortable.includes(header) ? "cursor-pointer hover:bg-gray-300" : "bg-gray-200"
                } ${variant === "short" ? "py-2 text-[1rem] 2xl:text-[1.2vw]" : "py-3 text-[1rem] 2xl:text-[1.2vw]"}`}
              >
                {header}{" "}
                {sortable.includes(header) && sortedColumn === header && (
                  <span className="inline-block ml-1 text-[1rem] 2xl:text-[1.2vw]">
                    {sortOrder === "asc" ? "▲" : "▼"}
                  </span>
                )}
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
                  className={`text-center px-3 ${
                    variant === "short" ? "py-2 text-[1rem] 2xl:text-[1.2vw]" : "py-3 text-[1rem] 2xl:text-[1.2vw]"
                  }`}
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
