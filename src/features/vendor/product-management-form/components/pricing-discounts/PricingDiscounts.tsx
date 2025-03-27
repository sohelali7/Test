"use client";

import { InputField } from "@/components";
// import { ICreateProductFormPayload } from "@/services";
// import { ProductFormData } from "@/constants/services";

/**
 * Props interface for PricingDiscounts component.
 */
interface PricingDiscountsProps {
  /** Form data containing product pricing details */
  // formData?: ICreateProductFormPayload;
  /** Function to handle input field changes */
  handleChange: (field: string, value: string) => void;
   price:string
  tax:string
  discount:string
  finalPrice:string
}

/**
 * PricingDiscounts Component
 * 
 * This component renders a form section for setting product pricing and discounts.
 * It includes fields for price, discount percentage, tax, and final price.
 * 
 * @component
 * @param {PricingDiscountsProps} props - The component props.
 * @returns {JSX.Element} The rendered component.
 */
export const PricingDiscounts: React.FC<PricingDiscountsProps> = ({
  handleChange,
  price,
   tax,
  discount,
  finalPrice
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className=" text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-4">Pricing & Discounts</h2>

      {/* Price & Discount */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="price"
          value={price}
          label="Price"
          type="number"
          placeholder="AED0"
          
          onChange={(e) => handleChange("price", e.target.value)}
        />
        <InputField
          name="discount"
          label="Discount (%)"
          type="number"
             value={discount}
          placeholder="0"
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div>

      {/* Tax & Final Price */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="tax"
          label="Tax (%)"
            value={tax}
          type="number"
          placeholder="%"
          onChange={(e) => handleChange("tax", e.target.value)}
        />
        <InputField
          name="finalPrice"
          label="Final Price"
            value={finalPrice}
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("finalPrice", e.target.value)}
        />
      </div>
    </div>
  );
};
