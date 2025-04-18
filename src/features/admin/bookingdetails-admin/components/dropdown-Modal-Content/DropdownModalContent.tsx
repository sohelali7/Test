import { Button, Dropdown } from "@/components";
import {
  TAdminVendorListResponseData,
  useAdminVendorListQuery,
} from "@/services";
import { useState } from "react";
// Make sure this path is correct

interface DropdownModalContentProps {
  selected: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DropdownModalContent({
  onChange,
  onCancel,
  onConfirm,
}: DropdownModalContentProps) {
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);

  // 🔁 API Call to get vendor list
  const { isError, isLoading, data } = useAdminVendorListQuery();

  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  // 🧠 Prepare dropdown data
  const vendorNames: string[] =
    data?.map((vendor: TAdminVendorListResponseData) => vendor.name) || [];

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="space-y-4">
      <Dropdown
        options={vendorNames}
        placeholder="Select Staff"
        onSelect={(value) => {
          setSelectedStaff(value); // Local state set
          onChange(value); // Parent ko inform karo
        }}
      />

      <div className="flex justify-center gap-3">
        <Button
          variant="btnbackgroundpurple"
          title="Cancel"
          onClick={onCancel}
          widthClass="w-[8rem]"
          customeclass="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded"
        />

        <Button
          variant="purple"
          title="Assign"
          onClick={onConfirm}
          widthClass="w-[8rem]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          disabled={!selectedStaff}
        />
      </div>
    </div>
  );
}
