/**
 * PaginationControls Component
 *
 * This reusable component provides PaginationControls controls for navigating through multiple pages.
 * Users can switch pages using next/previous buttons or select a specific page from a dropdown.
 *
 * Props:
 * - page (number): Current active page number.
 * - setPage (function): Function to update the page number.
 * - totalPages (number): Total number of pages available.
 * - pageSize (number, optional): Number of items per page (not currently used in logic).
 * - className (string, optional): Additional CSS classes for styling.
 *
 * Functionality:
 * - Displays the current page and total pages.
 * - Provides a dropdown to select a page directly.
 * - Includes previous and next buttons with disabled states when at the first or last page.
 */
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
  pageSize?: number;
  className?: string;
}

export function PaginationControls({
  page,
  setPage,
  totalPages,
  className = "",
}: PaginationProps) {
  return (
    <div
      className={`flex flex-col md:flex-row justify-between mt-4 text-[1rem] 2xl:text-[1vw] font-medium ${className}`}
    >
      <span className="mr-4 md:mx-4 text-textGray">
        Page {page} of {totalPages}
      </span>
      <div className="w-[14rem] 2xl:w-[15vw] flex flex-row justify-between items-center">
        <div className="w-[12rem] 2xl:w-[16vw] pr-5 flex flex-row justify-between items-center">
          <span className="text-textGray">Go to page</span>
          <select
            value={page}
            onChange={(e) => setPage(Number(e.target.value))}
            className="border border-gray-200 p-1 rounded-lg"
          >
            {Array.from({ length: totalPages }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </div>
        <div className="w-[5rem] 2xl:w-[15vw] flex flex-row justify-between items-center">
          <button
            onClick={() => setPage(Math.max(page - 1, 1))}
            disabled={page === 1}
            className="border border-gray-400 p-1 rounded-xl disabled:opacity-50"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={() => setPage(Math.min(page + 1, totalPages))}
            disabled={page === totalPages}
            className="border border-gray-400 p-1 rounded-xl disabled:opacity-50"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
}
