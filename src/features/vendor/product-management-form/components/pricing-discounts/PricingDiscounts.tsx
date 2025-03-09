"use client";
import { InputField } from "@/components";
import { ProductFormData } from "../../AddProductForm";

interface PricingDiscountsProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}

export const PricingDiscounts: React.FC<PricingDiscountsProps> = ({
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">Pricing & Discounts</h2>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="Price"
          label="Price"
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("Price", e.target.value)}
        />
        <InputField
          name="discount"
          label="Discount (%)"
          type="number"
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="tex"
          label="Tex(%)"
          type="number"
          placeholder="%"
          onChange={(e) => handleChange("Price", e.target.value)}
        />
        <InputField
          name="Final Price"
          label="Discount (%)"
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div>
    </div>
  );
};
