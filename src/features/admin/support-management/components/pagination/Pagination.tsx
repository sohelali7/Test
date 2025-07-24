/**
 * PaginationControls Component
 * 
 * This component provides PaginationControls controls for navigating through pages.
 * It allows users to switch pages using next/previous buttons or select a specific page from a dropdown.
 * 
 * Props:
 * - page: Current active page number.
 * - setPage: Function to update the page number.
 * - totalPages: Total number of pages available.
 * 
 * Functionality:
 * - Displays the current page and total pages.
 * - Provides a dropdown to select a page directly.
 * - Includes previous and next buttons with disabled states when at the first or last page.
 */
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

interface PaginationProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
}

export function PaginationControls({ page, setPage, totalPages }: PaginationProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mt-4 text-[1rem] 2xl:text-[1vw] font-medium">
      <span className="mx-4 text-textGray ">
        {page} - {totalPages} of {totalPages} Pages
      </span>
      <div className="w-[14rem] 2xl:w-[15vw] flex flex-row justify-between items-center">
        <div className="w-[12rem] 2xl:w-[16vw] pr-5 flex flex-row justify-between items-center">
          <span className="text-textGray">The page on</span>

          <select
            value={page}
            onChange={(e) => setPage(Number(e.target.value))}
            className="border border-gray-200 p-1 rounded-lg"
          >
            {Array.from({ length: totalPages }, (_, i) => (
              <option
                className="border border-gray-200 p-1 rounded-lg"
                key={i + 1}
                value={i + 1} 
              >
                {i + 1}
              </option>
            ))}
          </select>
        </div>
        <div className="w-[5rem] 2xl:w-[15vw] flex flex-row justify-between items-center">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="border border-gray-400 p-1 rounded-xl"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className="border border-gray-400 p-1 rounded-xl"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
}