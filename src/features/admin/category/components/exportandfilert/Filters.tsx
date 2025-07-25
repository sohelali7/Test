// Filters.tsx

import { CiSearch } from "react-icons/ci";

import { GoDownload } from "react-icons/go";
import { Button, InputField } from "@/components";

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
    Orderid: string;
    Customer: string;
    category: string;
    products: string;
    status: string;
    search: string;
  };
  handleFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleExport: () => void;
}

export function Filters({
  filters,
  handleFilterChange,
  handleExport,
}: FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mb-4 md:gap-[10rem]">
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
        className="flex justify-center md:justify-end items-center w-full
       md:w-[15rem] 2xl:w-[17vw] py-2"
      >
        <Button
          customeclass="py-[0.5rem] w-full md:w-auto"
          heightClass="md:h-[2.7rem] 2xl:h-[3.1vw]"
          title="Export"
          variant="CustomBtn"
          onClick={handleExport}
          rightIcon={
            <GoDownload className="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.4vw]" />
          }
        />
      </div>
    </div>
  );
}
