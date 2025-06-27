// Filters.tsx
import { CiSearch } from "react-icons/ci";
// import { IoFilterSharp } from "react-icons/io5";
import { GoDownload } from "react-icons/go";
import { Button, InputField } from "@/components";

interface FiltersProps {
  filters: {
    orderId: string;
    customerName: string;
    serviceName: string;
    orderDate: string;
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
      <div className="flex justify-between items-center w-[15rem] 2xl:w-[17vw]">
        <select
          value={filters.status}
          onChange={(e) => filterStatus(e.target.value)}
          className="border border-gray-300 px-2 py-[0.9rem] rounded-md"
        >
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="CONFiRMED">Confirmed</option>
        </select>
        <Button
          customeclass=""
          title="Export"
          variant="CustomBtn"
          onClick={handleExport}
          rightIcon={<GoDownload className="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.4vw]" />}
        />
      </div>
    </div>
  );
}
