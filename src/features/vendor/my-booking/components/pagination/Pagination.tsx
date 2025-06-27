import { Button, Dropdown } from "@/components";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
interface PaginationProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
}

export function Pagination({ page, setPage, totalPages }: PaginationProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mt-4 text-[1rem] 2xl:text-[1vw] font-medium">
      <span className="mr-4 md:mx-4 text-textGray ">
        {page} - {totalPages} of {totalPages} Pages
      </span>
      <div className="w-[20rem] 2xl:w-[20vw] flex flex-row justify-between items-center">
        <div className="w-[17rem] 2xl:w-[20vw] pr-5 2xl:pr-[2vw] flex flex-row justify-between items-center">
          <span className="text-textGray 2xl:text-[1.2vw]">The page on</span>
          <div className="w-[5rem]">
            <Dropdown
              options={Array.from({ length: totalPages }, (_, i) =>
                String(i + 1)
              )}
              placeholder="Select Page"
              selected={String(page)}
              onSelect={(value) => setPage(Number(value))}
            />
          </div>
        </div>
        <div className="w-[8rem] 2xl:w-[15vw] flex flex-row justify-between items-center">
          <Button
            customeclass=""
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="border border-gray-400 p-1 rounded-xl"
            leftIcon={<FaAngleLeft />}
          />

          <Button
            customeclass=""
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPages}
            className="border border-gray-400 p-1 rounded-xl"
            leftIcon={<FaAngleRight />}
          />
        </div>
      </div>
    </div>
  );
}
