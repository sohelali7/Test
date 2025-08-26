import { ChevronDown } from "lucide-react";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

interface PaginationProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
  className?: string;
  labelText?: string;
}

export function PaginationControls({
  page,
  setPage,
  totalPages,
  className = "",
  labelText = "The page on",
}: PaginationProps) {
  // ✅ If there are no pages, show message instead of pagination controls
  if (!totalPages || totalPages === 0) {
    return (
      <div className={`flex justify-center mt-4 text-gray-500 ${className}`}>
        No records available
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col md:flex-row justify-between mt-4 text-[1rem] 2xl:text-[1vw] font-medium ${className}`}
    >
      <span className="mr-4 md:mx-4 text-textGray ">
        {page} of {totalPages} Pages
      </span>
      <div className="w-[14rem] 2xl:w-[16vw] flex flex-row justify-between items-center">
        <div className="w-[12rem] 2xl:w-[11vw] flex flex-row items-center">
          <span className="text-textGray pr-[1rem] ">{labelText}</span>
          <div className="relative w-fit">
            <select
              value={page}
              onChange={(e) => setPage(Number(e.target.value))}
              className="appearance-none border border-gray-200 p-1 2xl:p-[0.5vw]
               pr-[1.5rem] 2xl:pr-[2vw] rounded-lg "
            >
              {Array.from({ length: totalPages }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <ChevronDown
              className="absolute right-2 top-1/2 -translate-y-1/2 
            pointer-events-none w-4 h-4 2xl:w-[1.7vw] 2xl:h-[1.7vw] text-gray-700"
            />
          </div>
        </div>
        <div className="w-[5rem] 2xl:w-[5vw] flex flex-row justify-between items-center">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="border border-gray-400 p-1 rounded-md"
          >
            <FaAngleLeft className="2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </button>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className="border border-gray-400 p-1 rounded-md"
          >
            <FaAngleRight className="2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </button>
        </div>
      </div>
    </div>
  );
}
