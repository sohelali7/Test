import { Button, Dropdown } from "@/components";
import {
  IUpdateVendorResponse,
  TAdminVendorListResponseData,
  useAdminVendorListQuery,
  useUpdateVendorMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface DropdownModalContentProps {
  selected: string;
  bookingId: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DropdownModalContent({
  onChange,
  onCancel,
  bookingId,
  onConfirm,
}: DropdownModalContentProps) {
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null); // name
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null); // id

  const { isError, isLoading, data } = useAdminVendorListQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const handleUpdateSuccess = (data: IUpdateVendorResponse) => {
    toast.success(data.message);
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onUpdateVendor } = useUpdateVendorMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  // Prepare dropdown name list
  const vendorNames: string[] =
    data?.map((vendor: TAdminVendorListResponseData) => vendor.name) || [];

  //  Final confirm click with vendor ID
  const onConfirme = () => {
    if (!selectedStaffId) return;
    const payload = {
      bookingId,
      vendorId: selectedStaffId, // send ID not name
    };
    console.log("payload::",payload)
    onUpdateVendor(payload); // Send payload with ID
    onConfirm();
  };

  // ADD this instead:
  useEffect(() => {
    const selectedVendor = data?.find(
      (vendor: TAdminVendorListResponseData) => vendor.name === selectedStaff
    );
    setSelectedStaffId(selectedVendor?.id || null);
  }, [selectedStaff, data]);
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }
  return (
    <div className="space-y-4">
      <Dropdown
        options={vendorNames}
        placeholder="Select Staff"
        onSelect={(value) => {
          setSelectedStaff(value); // Save selected name
          onChange(value); // Parent notify (not removed as per your request)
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
          onClick={onConfirme}
          widthClass="w-[8rem]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          disabled={!selectedStaff}
        />
      </div>
    </div>
  );
}
