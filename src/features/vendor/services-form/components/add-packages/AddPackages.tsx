"use client";
import { Dropdown, InputField } from "@/components";
import { ProductFormData } from "../../AddServicesForm";

/**
 * Props interface for AddPackages component.
 */
interface PricingDiscountsProps {
  formData?: ProductFormData; // Optional form data containing product details
  handleChange: (field: string, value: string) => void; // Function to handle input changes
}

/**
 * AddPackages Component
 * 
 * This component renders a UI section for adding service packages, including inputs for service name, cost,
 * category selection, and service description. It also includes buttons to increase or decrease package count.
 * 
 * @component
 * @param {PricingDiscountsProps} props - Component props including form data and handleChange function.
 */
export const AddPackages: React.FC<PricingDiscountsProps> = ({ handleChange }) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      {/* Header with title and add/remove package buttons */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold mb-4">Add Packages</h2>
        <div className="flex justify-center items-center">
          <div className="flex justify-center items-center border text-white rounded-lg bg-purple-400 p-3 w-[1.5rem] h-[1.5rem]">-</div>
          <div className="flex justify-center items-center border rounded-lg text-white bg-purple-500 p-3 w-[1.5rem] h-[1.5rem]">+</div>
        </div>
      </div>
      
      {/* Service Name Input */}
      <InputField
        name="sevicename"
        label="Service Name"
        type="text"
        placeholder="Service Name"
        onChange={(e) => handleChange("sevicesname", e.target.value)}
      />
      
      {/* Cost and Category Selection */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="cost"
          label="Cost"
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("cost", e.target.value)}
        />
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Category
          </label>
          <Dropdown
            options={["Status"]}
            onSelect={() => console.log()}
            placeholder="Select"
          />
        </div>
      </div>
      
      {/* Service Description */}
      <div className="py-4">
        <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
          Service Description
        </label>
        <textarea
          name="servicedescription"
          onChange={(e) => handleChange("servicedescription", e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Details"
          required
        />
      </div>
    </div>
  );
};