import { Button, Dropdown } from "@/components";
import {
  TAdminVendorListResponseData,
  useAdminVendorListQuery,
} from "@/services";

/**
 * Props for DropdownModalContent component.
 */
interface DropdownModalContentProps {
  selected: string; // Currently selected vendor (passed from parent)
  onChange: (value: string) => void; // To update selected vendor in parent
  onCancel: () => void; // Cancel button callback
  onConfirm: () => void; // Confirm/Assign button callback
}

/**
 * DropdownModalContent Component
 *
 * Renders a dropdown to select vendor and buttons to cancel or confirm the selection.
 */
export function DropdownModalContent({
  selected,
  onChange,
  onCancel,
  onConfirm,
}: DropdownModalContentProps) {
  //  Fetch vendor list via API
  const { isError, isLoading, data } = useAdminVendorListQuery();

  //  Check if data is available or not
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  //  Prepare dropdown options (just vendor names as strings)
  const vendorNames: string[] =
    data?.map((vendor: TAdminVendorListResponseData) => vendor.name) || [];

  //  Show loading/error/no data state
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <div className="space-y-4 border-t-2 border-gray-300">
      {/*  Dropdown for selecting vendor */}
      <div className="pt-4">
        <label className="text-[0.8rem] 2xl:text-[0.8vw]">Select Vendor</label>

        <Dropdown
          options={vendorNames}
          placeholder="Select"
          onSelect={onChange} // Directly updates parent selected value
        />
      </div>

      {/*  Buttons: Cancel and Confirm */}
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
          disabled={!selected} // Disable Assign if nothing is selected
        />
      </div>
    </div>
  );
}
