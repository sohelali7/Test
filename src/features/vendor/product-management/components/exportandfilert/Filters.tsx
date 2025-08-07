// Filters.tsx
import { CiSearch } from "react-icons/ci";
// import { IoFilterSharp } from "react-icons/io5";
import { GoDownload } from "react-icons/go";
import { Button, InputField } from "@/components";
import { MdAdd, MdOutlineFilterList } from "react-icons/md";
import { useState } from "react";
import { ModalCard } from "@/components";
import { DropdownModalContent } from "../dropdown-Modal-Content";
import { useAuthStore } from "@/services";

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
  const { activeSession } = useAuthStore();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState("");
  const handleCancel = () => {
    setIsEditModalOpen(false);
    setSelectedStaff("");
  };

  const handleAssign = () => {
    setIsEditModalOpen(false);
  };
  const roleData = activeSession?.user?.role;

  return (
    <div className="flex flex-col md:flex-row justify-between mb-4">
      <InputField
        type="text"
        name="search"
        value={filters.search}
        onChange={handleFilterChange}
        placeholder="Search"
        customClassName="bg-transparent border-2 border-gray-300 2xl:h-[3vw] mb-2 hover:border-gray-500 "
        lefticon={
          <CiSearch className="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
        }
      />
      <div
        className="flex flex-col md:flex-row justify-between items-center w-full
       md:w-[24rem] xl:w-[26rem] 2xl:w-[26vw] gap-2 py-2 "
      >
        <div>
          {roleData === "admin" && (
            <Button
              customeclass="py-[0.5rem] "
              heightClass="md:h-[2.7rem] 2xl:h-[3.1vw]"
              title="Add Offers"
              variant="CustomBtn"
              onClick={() => setIsEditModalOpen(true)}
              rightIcon={
                <MdAdd className="cursor-pointer text-gray-500 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
              }
            />
          )}
        </div>
        <div className="flex flex-row justify-between items-center gap-2">
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => filterStatus(e.target.value)}
              className="appearance-none border border-gray-300 md:py-[0.5rem] p-3 pr-8 rounded 
           2xl:px-[1.4vw] 2xl:py-[0.7vw] 2xl:pr-[2vw] 2xl:text-[1.1vw] 
           focus:outline-none focus:border-gray-500 hover:border-gray-500 
           transition-all duration-200 w-[7.5rem] 2xl:w-[8vw]"
            >
              <option className="text-[1rem] 2xl:text-[0.8vw]" value="">
                Filter
              </option>
              <option className="text-[1rem] 2xl:text-[0.8vw]" value="active">
                Active
              </option>
              <option className="text-[1rem] 2xl:text-[0.8vw]" value="inactive">
                Inactive
              </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-600">
              <MdOutlineFilterList className="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.4vw]" />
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
      {roleData === "admin" && (
        <ModalCard
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Product"
          height="h-[33rem] 2xl:h-[30vw]"
          width=""
        >
          <DropdownModalContent
            selected={selectedStaff}
            onChange={setSelectedStaff}
            onCancel={handleCancel}
            onConfirm={handleAssign}
          />
        </ModalCard>
      )}
    </div>
  );
}
