// Filters.tsx

import { CiSearch } from "react-icons/ci";
// import { IoFilterSharp } from "react-icons/io5";
import { GoDownload } from "react-icons/go";
import { Button, InputField } from "@/components";
import { MdOutlineFilterList } from "react-icons/md";

/**
 * Filters Component
 *
 * This component renders a search input field and action buttons for filtering and exporting data.
 *
 * Props:
 * - filters: Object containing filter values (Order ID, Customer, Category, Products, Status, Search)
 * - handleFilterChange: Function to update filter state when input changes
 * - handleExport: Function to handle exporting filtered data
 */

interface FiltersProps {
  filters: {
    search: string;
    customer: string;
    id: string;
    status: string;
    name: string;
  };
  handleFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleExport: () => void;
  filterStatus: (status: string) => void;
}

export function Filters({
  filters,
  handleFilterChange,
  handleExport,
  filterStatus,
}: FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mb-4">
      {/* Search Input Field */}
      <InputField
        type="text"
        name="search"
        value={filters.search}
        onChange={handleFilterChange}
        placeholder="Search"
        customClassName="bg-transparent border-2 border-gray-300 2xl:h-[3vw] hover:border-gray-500"
        lefticon={
          <CiSearch className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
        }
      />

      {/* Action Buttons: Filter and Export */}
      <div
        className="flex justify-between items-center gap-2  w-full md:w-[15.5rem]
       2xl:w-[16.5vw] py-2 "
      >
        <div className="relative">
          <select
            value={filters.status}
            onChange={(e) => filterStatus(e.target.value)}
            className="appearance-none border border-gray-300 md:py-[0.5rem] p-3 pr-8 rounded 
           2xl:px-[1.4vw] 2xl:py-[0.7vw] 2xl:pr-[2vw] 2xl:text-[1.1vw] 
           focus:outline-none focus:border-gray-500 hover:border-gray-500 
           transition-all duration-200"
          >
            <option className="text-[1rem] 2xl:text-[0.8vw]" value="">
              Filter
            </option>
            <option className="text-[1rem] 2xl:text-[0.8vw]" value="pending">
              Pending
            </option>
            <option className="text-[1rem] 2xl:text-[0.8vw]" value="Approved">
              Approved
            </option>
            <option className="text-[1rem] 2xl:text-[0.8vw]" value="Refunded">
              Refunded
            </option>
            <option className="text-[1rem] 2xl:text-[0.8vw]" value="Rejected">
              Rejected
            </option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2 2xl:right-[.5vw] flex items-center text-gray-600">
            <MdOutlineFilterList className="w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </div>
        </div>
        <Button
          customeclass="py-[0.5rem]"
          heightClass="md:h-[2.7rem] 2xl:h-[3.1vw]"
          title="Export"
          variant="CustomBtn"
          onClick={handleExport}
          rightIcon={
            <GoDownload className="w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          }
        />
      </div>
    </div>
  );
}
