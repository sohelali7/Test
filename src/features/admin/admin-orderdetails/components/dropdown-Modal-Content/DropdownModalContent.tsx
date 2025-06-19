import { Button, Dropdown } from "@/components";
import {
  IUpdateOrderVendorResponse,
  TAdminVendorListResponseData,
  useAdminVendorListQuery,
  useUpdateOrderVendorMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

interface DropdownModalContentProps {
  selected: string;
  onChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
  orderId: string;
}

export function DropdownModalContent({
  onChange,
  onCancel,
  orderId,
}: DropdownModalContentProps) {
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null); // name
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null); // id

  console.log("BookingId", orderId);

  const { isError, isLoading, data } = useAdminVendorListQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const handleUpdateSuccess = (data: IUpdateOrderVendorResponse) => {
    toast.success(data.message);
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onUpdateOrdervendor } = useUpdateOrderVendorMutation({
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
      orderId,
      vendorId: selectedStaffId, // send ID not name
    };
    onUpdateOrdervendor(payload); // Send payload with ID
  };

  // Move this logic into a useEffect
  useEffect(() => {
    const selectedVendor = data?.find(
      (vendor: TAdminVendorListResponseData) => vendor.name === selectedStaff
    );
    setSelectedStaffId(selectedVendor?.id || null);
  }, [selectedStaff, data]); // ✅ Re-run only when selectedStaff or data changes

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

          // Find matching vendor from data and get its id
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
