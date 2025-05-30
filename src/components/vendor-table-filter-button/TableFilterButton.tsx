import { CiSearch } from "react-icons/ci";
// import { IoFilterSharp } from "react-icons/io5";
import { GoDownload } from "react-icons/go";
import { Button, InputField, ToggleSwitch } from "@/components";

interface FiltersProps {
  filters: {
    Orderid?: string;
    Customer?: string;
    category?: string;
    products?: string;
    status?: string;
    search: string;
    name: string,
    
  };
  showSwitch?: boolean; //  enable switch if needed
  switchOptions?: string[]; // pass options like ["Order", "Booking"]
  selectedSwitch?: string;
  onSwitchChange?: (value: string) => void;

  handleFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleExport: () => void;
  filterStatus: (status: string) => void;
}

export function TableFilterButton({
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
      <div className=" flex flex-col md:flex-row items-center gap-4">
        {/* Reusable Switch */}
        {showSwitch && switchOptions.length > 0 && (
          <ToggleSwitch
            options={switchOptions}
            selected={selectedSwitch}
            onChange={onSwitchChange}
          />
        )}

        {/* Input field for search */}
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
      </div>
      <div className="flex gap-2">
        <select
          value={filters.status}
          onChange={(e) => filterStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <Button
          customeclass="2xl:py-[0.4vw] py-[0.5rem]"
          title="Export"
          variant="CustomBtn"
          onClick={handleExport}
          rightIcon={
            <GoDownload className="w-4 2xl:w-[4vw] h-4 2xl:h-[1.1vw]" />
          }
        />
      </div>
    </div>
  );
}
