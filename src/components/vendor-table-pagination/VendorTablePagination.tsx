import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
interface PaginationProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
}

export function VendorTablePagination({
  page,
  setPage,
  totalPages,
}: PaginationProps) {
  //   VendorTablePagination` component renders a pagination control for navigating
  //  * between pages of a vendor table.
  //  *
  //  * It allows the user to:
  //  * - View the current page.
  //  * - Select a page from a dropdown.
  //  * - Navigate to the previous or next page using buttons.
  //  *

  return (
    <div className="flex flex-col md:flex-row justify-between mt-4 text-[1rem] 2xl:text-[1vw] font-medium">
      {/* Page information: current page and total pages */}
      <span className="mr-4 md:mx-4 text-textGray ">
        {page} - {totalPages} of {totalPages} Pages
      </span>
      <div className="w-[14rem] 2xl:w-[16vw] flex flex-row justify-between items-center">
        <div className="w-[12rem] 2xl:w-[14vw] flex flex-row  items-center">
          <span className="text-textGray pr-[1rem] ">The page on</span>
          {/* Dropdown for selecting page */}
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
        <div className="w-[5rem] 2xl:w-[5vw] flex flex-row justify-between items-center">
          {/* Button for navigating to the previous page */}
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="border border-gray-400 p-1 rounded-md"
          >
            <FaAngleLeft />
          </button>
          {/* Button for navigating to the next page */}
          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className="border border-gray-400 p-1 rounded-md"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
}
