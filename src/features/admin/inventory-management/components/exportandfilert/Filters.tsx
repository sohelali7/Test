// Filters.tsx

import { CiSearch } from "react-icons/ci";
// import { IoFilterSharp } from "react-icons/io5";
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
        customClassName="bg-transparent border-2 border-gray-300 2xl:h-[3vw]"
        lefticon={
          <CiSearch className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
        }
      />

      {/* Action Buttons: Filter and Export */}
      <div className="flex justify-between items-center w-[16.1rem] md:w-[17rem] 2xl:w-[17vw] gap-2">
        <select
          value={filters.status}
          onChange={(e) => filterStatus(e.target.value)}
          className="border p-4 rounded-lg "
        >
          <option value="">All Status</option>
          <option value="IN_STOCK">In stock</option>
          <option value="OUT_OF_STOCK">Out of Stock</option>
        </select>
        <Button
          customeclass=""
          title="Export"
          variant="CustomBtn"
          onClick={handleExport}
          rightIcon={<GoDownload  className="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.4vw]"/>}
        />
      </div>
    </div>
  );
}
