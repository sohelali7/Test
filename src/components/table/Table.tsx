import React, { JSX } from "react";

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
}: TableProps<T>): JSX.Element {
  return (
    <div className="table-container overflow-x-auto">
      <table className={`min-w-full border-2 border-lightGray rounded-lg `}>
        <thead className={"bg-golden border-b-2 border-lightGray"}>
          <tr>
            {headers?.map((header, index) => (
              <th
                key={index}
                className={`px-4 py-3 text-center text-[1rem] 2xl:text-[1.2vw] 2xl:py-[1.5vw] sm:text-base  ${
                  headerStyles?.[header] || ""
                }`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data?.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className={`${
                rowIndex !== data?.length - 1
                  ? "border-b-2 border-lightGray"
                  : ""
              }`}
            >
              {headers?.map((header, colIndex) => (
                <td
                  key={colIndex}
                  className="text-center  px-4 py-3 text-[1rem] 2xl:text-[1.2vw] 2xl:leading-[2vw] "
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
