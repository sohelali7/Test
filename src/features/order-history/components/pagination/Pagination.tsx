import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * Pagination component for navigating between pages.
 *
 * @param currentPage - The current active page.
 * @param totalPages - Total number of pages.
 * @param onPageChange - Function to update the current page.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  /**
   * Function to generate page numbers dynamically.
   * @returns Array of page numbers and '...' for gaps.
   */
  const getPageNumbers = (): (number | string)[] => {
    let pages: (number | string)[] = [];

    if (totalPages <= 5) {
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else if (currentPage <= 3) {
      pages = [1, 2, 3, "...", totalPages];
    } else if (currentPage >= totalPages - 2) {
      pages = [1, "...", totalPages - 2, totalPages - 1, totalPages];
    } else {
      pages = [
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages,
      ];
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-end space-x-2 mt-4 2xl:mt-[1vw]">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 2xl:p-[0.5vw] rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Page Numbers */}
      <div className="flex flex-wrap justify-center space-x-2 2xl:space-x-2">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === "number" && onPageChange(page)}
            className={`w-10 h-10 2xl:w-[2.5vw] 2xl:h-[2.5vw] flex items-center justify-center rounded-full text-[1rem] 2xl:text-[1.3vw] font-medium transition-all
              ${
                currentPage === page
                  ? "bg-teal-500 text-white"
                  : "hover:bg-gray-200"
              }
              ${page === "..." ? "cursor-default text-gray-400" : ""}`}
            disabled={page === "..."}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 2xl:w-[2vw] 2xl:h-[2vw]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
