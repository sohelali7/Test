"use client";

import { CiSearch } from "react-icons/ci";
import { GoDownload } from "react-icons/go";
import { MdOutlineFilterList } from "react-icons/md";
import { Button, InputField, ToggleSwitch } from "@/components";

export enum UserType {
  CUSTOMER = "Customer",
  VENDOR = "Vendor",
}
interface FiltersProps {
  filters: {
    id?: string;
    Customer?: string;
    category?: string;
    products?: string;
    status?: string;
    name: string;
    search: string;
  };
  showSwitch?: boolean;
  switchOptions?: string[];
  selectedSwitch?: string;
  onSwitchChange?: (value: string) => void;
  handleFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleExport: () => void;
  filterStatus: (status: string) => void;
}

export function Filters({
  filters,
  handleFilterChange,
  handleExport,
  showSwitch = false,
  switchOptions = [],
  selectedSwitch = "",
  onSwitchChange = () => {},
  filterStatus,
}: FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between mb-4 gap-4 items-center">
      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* Reusable Switch */}
        {showSwitch && switchOptions.length > 0 && (
          <ToggleSwitch
            options={switchOptions}
            selected={selectedSwitch}
            onChange={onSwitchChange}
          />
        )}

        {/* Search Input */}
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
      </div>

      <div className="flex gap-2 items-center">
        {/* Filter Dropdown */}
        <div className="relative">
          <select
            value={filters.status}
            onChange={(e) => filterStatus(e.target.value)}
            className="appearance-none border border-gray-300 md:py-[0.5rem] p-3 pr-8 rounded 
           2xl:px-[1.4vw] 2xl:py-[0.7vw] 2xl:pr-[2vw] 2xl:text-[1.1vw] 
           focus:outline-none focus:border-gray-500 hover:border-gray-500 
           transition-all duration-200"
          >
            <option value="">Filter</option>

            {/* Corrected condition based on Customer/Vendor */}
            {selectedSwitch === UserType.VENDOR ? (
              <>
                <option className="text-[1rem] 2xl:text-[0.8vw]" value="active">
                  Active
                </option>
                <option
                  className="text-[1rem] 2xl:text-[0.8vw]"
                  value="inActive"
                >
                  InActive
                </option>
              </>
            ) : (
              <>
                <option className="text-[1rem] 2xl:text-[0.8vw]" value="active">
                  Active
                </option>
                <option
                  className="text-[1rem] 2xl:text-[0.8vw]"
                  value="inActive"
                >
                  InActive
                </option>
              </>
            )}
          </select>

          <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-600">
            <MdOutlineFilterList className="w-6 h-6 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </div>
        </div>

        {/* Export Button */}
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
