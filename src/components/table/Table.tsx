"use client";

import { useMemo, useState } from "react";

// Table component props interface
export interface ITableProps<T> {
  headers: string[];
  data: T[];
  renderCell: (item: T, header: string, index: number) => React.ReactNode;
  headerStyles?: { [header: string]: string };
  sortable?: string[];
  variant?: "normal" | "short";
  columnKeyMap?: Record<string, keyof T>;
  containerClassName?: string;
  customSortHandlers?: Record<string, (a: T, b: T) => number>; // ✅ NEW
}

//  Generic Reusable Table Component
export function Table<T>({
  headers,
  data,
  renderCell,
  headerStyles,
  sortable = [],
  variant = "normal",
  columnKeyMap = {},
  containerClassName = "", // 👈 default empty
  customSortHandlers = {}, // ✅ NEW
}: ITableProps<T>): JSX.Element {
  const [sortedColumn, setSortedColumn] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sortedData = useMemo(() => {
    if (!sortedColumn) return [...data];

    // ✅ Use custom sort handler if available
    if (customSortHandlers?.[sortedColumn]) {
      return [...data].sort((a, b) =>
        sortOrder === "asc"
          ? customSortHandlers[sortedColumn](a, b)
          : customSortHandlers[sortedColumn](b, a)
      );
    }

    const dataKey = columnKeyMap[sortedColumn];
    if (!dataKey) return [...data];

    return [...data].sort((a, b) => {
      const aValue = a[dataKey];
      const bValue = b[dataKey];

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      // Date
      const aDate = new Date(aValue as string);
      const bDate = new Date(bValue as string);
      if (!isNaN(aDate.getTime()) && !isNaN(bDate.getTime())) {
        return sortOrder === "asc"
          ? aDate.getTime() - bDate.getTime()
          : bDate.getTime() - aDate.getTime();
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return 0;
    });
  }, [data, sortedColumn, sortOrder, columnKeyMap, customSortHandlers]);

  const handleSort = (header: string) => {
    const isSortable =
      columnKeyMap[header] || customSortHandlers?.[header] ? true : false;
    if (!isSortable) return;

    setSortOrder((prev) =>
      sortedColumn === header ? (prev === "asc" ? "desc" : "asc") : "asc"
    );
    setSortedColumn(header);
  };

  return (
    <div
      className={`table-container overflow-x-auto rounded-xl scrollbar-thin 
        scrollbar-thumb-gray-400 scrollbar-track-gray-200 ${
          variant === "short"
            ? "text-[1rem] 2xl:text-[1.2vw]"
            : "text-[1rem] 2xl:text-[1.2vw]"
        } ${containerClassName}`}
    >
      <table
        className={`min-w-full ${
          variant === "short"
            ? "text-[1rem] 2xl:text-[1.2vw]"
            : "text-[1rem] 2xl:text-[1.2vw]"
        }`}
      >
        {/* Table Header */}
        <thead className="bg-gray-100 border-b overflow-hidden">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                onClick={() => handleSort(header)}
                className={`px-3 2xl:px-[1vw] py-2 2xl:py-[0.75vw] text-center select-none font-medium text-[1rem] 2xl:text-[1vw] overflow-hidden ${
                  headerStyles?.[header] || ""
                } ${
                  sortable.includes(header)
                    ? "cursor-pointer hover:bg-gray-200"
                    : ""
                }`}
              >
                {header}
                {sortable.includes(header) && sortedColumn === header && (
                  <span className="ml-1 2xl:ml-[0.25vw]">
                    {sortOrder === "asc" ? "▲" : "▼"}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {sortedData.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className={
                rowIndex !== sortedData.length - 1
                  ? "border-b border-gray-200 text-[1rem] 2xl:text-[1vw]"
                  : ""
              }
            >
              {headers.map((header, colIndex) => (
                <td
                  key={colIndex}
                  className="text-center px-3 py-4 text-[1rem] 2xl:text-[1vw]"
                >
                  {renderCell(item, header, rowIndex)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
