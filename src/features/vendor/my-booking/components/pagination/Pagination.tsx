import { Button } from "@/components";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
interface PaginationProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
}

export function PaginationControls({ page, setPage, totalPages }: PaginationProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mt-4 text-[1rem] 2xl:text-[1vw] font-medium">
      <span className="mr-4 md:mx-4 text-textGray ">
        {page} - {totalPages} of {totalPages} Pages
      </span>
      <div className="w-[17rem] 2xl:w-[20vw] flex flex-row justify-between items-center">
        <div className="w-[19rem] 2xl:w-[25vw] pr-5 2xl:pr-[2vw] flex flex-row justify-between items-center">
          <span className="text-textGray 2xl:text-[1.2vw]">The page on</span>

          <select
            value={page}
            onChange={(e) => setPage(Number(e.target.value))}
            className="border border-gray-200 p-1 rounded-lg 2xl:text-[1.2vw]"
          >
            {Array.from({ length: totalPages }, (_, i) => (
              <option
                className="border 2xl:w-[1.2vw] 2xl:text-[1.1vw] border-gray-200 p-1 2xl:p-[2vw] rounded-lg"
                key={i + 1}
                value={i + 1}
              >
                {i + 1}
              </option>
            ))}
          </select>
        </div>
        <div className="w-[10rem] 2xl:w-[15vw] flex flex-row justify-between items-center">
          <Button
            customeclass=""
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="border border-gray-400 p-1 rounded-md"
            leftIcon={<FaAngleLeft />}
          />

          <Button
            customeclass=""
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className="border border-gray-400 p-1 rounded-md"
            leftIcon={<FaAngleRight />}
          />
        </div>
      </div>
    </div>
  );
}
