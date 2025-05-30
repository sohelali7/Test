"use client";

import { InputField } from "@/components";

interface PricingDiscountsProps {
  handleChange: (field: string, value: string | number) => void;
  price: number;
  tax: number;
  discount: number;
  finalPrice: number;
}

export const PricingDiscounts: React.FC<PricingDiscountsProps> = ({
  handleChange,
  price,
  tax,
  discount,
  finalPrice,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-4">
        Pricing & Discounts
      </h2>

      {/* Price & Discount */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="price"
          label="Price"
          type="number"
          value={String(price)}
          placeholder="AED0"
          onChange={(e) => handleChange("price", Number(e.target.value))}
        />
        <InputField
          name="discount"
          label="Discount (%)"
          type="number"
          value={String(discount)}
          placeholder="0"
          onChange={(e) => handleChange("discount", Number(e.target.value))}
        />
      </div>

      {/* Tax & Final Price */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="tax"
          label="Tax (%)"
          type="number"
          value={String(tax)}
          placeholder="%"
          onChange={(e) => handleChange("tax", Number(e.target.value))}
        />
        <InputField
          name="finalPrice"
          label="Final Price"
          type="number"
          value={String(finalPrice)}
          placeholder="AED0"
          onChange={(e) => handleChange("finalPrice", Number(e.target.value))}
        />
      </div>
    </div>
  );
};
