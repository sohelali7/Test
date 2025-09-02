import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
  pageSize?: number;
  className?: string;
  hasData: boolean; // 👈 new prop
}

export function PaginationControls({
  page,
  setPage,
  totalPages,
  className = "",
  hasData,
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
            disabled={!hasData}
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
            disabled={page === 1 || !hasData} 
            className="border border-gray-400 p-1 rounded-xl disabled:opacity-50"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={() => setPage(Math.min(page + 1, totalPages))}
            disabled={page === totalPages || !hasData}
            className="border border-gray-400 p-1 rounded-xl disabled:opacity-50"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
}
