// Filters.tsx
import { CiSearch } from "react-icons/ci";
import { IoFilterSharp } from "react-icons/io5";
import { GoDownload } from "react-icons/go";
import { Button, InputField } from "@/components";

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
export function Filters({ filters, handleFilterChange, handleExport }:FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mb-4">
      <InputField
        type="text"
        name="search"
        value={filters.search}
        onChange={handleFilterChange}
        placeholder="Search"
        customClassName="bg-transparent border-2 border-gray-300 2xl:h-[3vw]"
        lefticon={<CiSearch className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />}
      />
      <div className="flex justify-between items-center w-[15rem] 2xl:w-[17vw]">
        <Button customeclass="" title="Filter" variant="CustomBtn" onClick={handleExport} rightIcon={<IoFilterSharp />} />
        <Button  customeclass="" title="Export" variant="CustomBtn" onClick={handleExport} rightIcon={<GoDownload className="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.4vw]" />} />
      </div>
    </div>
  );
}