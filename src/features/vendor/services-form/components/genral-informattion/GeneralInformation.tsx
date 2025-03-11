import React from "react";
import { InputField, Dropdown } from "@/components";
import { ProductFormData } from "../../AddServicesForm";

interface GeneralInformationProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}

export const GeneralInformation: React.FC<GeneralInformationProps> = ({
  formData,
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">General Information</h2>
      <InputField
        label="Product Name"
        type="text"
        name="productName"
        value={formData?.productName}
        onChange={(e) => handleChange("productName", e.target.value)}
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Category
          </label>
          <Dropdown
            options={["Category"]}
            onSelect={() => console.log()}
            placeholder="Select"
          />
        </div>

        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Sub Category
          </label>
          <Dropdown
            options={["Sub Category"]}
            onSelect={() => console.log()}
            placeholder="Sub category"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Brand
          </label>
          <Dropdown
            options={["Brand"]}
            onSelect={() => console.log()}
            placeholder="Select"
          />
        </div>
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            SUk
          </label>
          <Dropdown
            options={["SUk"]}
            onSelect={() => console.log()}
            placeholder="00"
          />
        </div>
      </div>

      <div className=" py-4">
      <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
      Details
          </label>
        <textarea
          name="Details"
          value={formData?.description}
          onChange={(e) => handleChange("Details", e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Write your message"
          required
        />
      </div>
    </div>
  );
};
