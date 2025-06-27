"use client";

import { InputField } from "@/components";
import { ProductFormData } from "@/services";
import { FieldErrors } from "react-hook-form";

interface PricingDiscountsProps {
  handleChange: (field: string, value: string | number) => void;
  price: number;
  tax: number;
  discount: number;
  finalPrice: number;
  errors?: FieldErrors<ProductFormData>;
}

export const PricingDiscounts: React.FC<PricingDiscountsProps> = ({
  handleChange,
  price,
  tax,
  discount,
  finalPrice,
  errors,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw]">
      <h2 className="text-[1.1rem] 2xl:text-[1.3vw] font-bold mb-4">
        Pricing & Discounts
      </h2>

      {/* Price & Discount */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            name="price"
            label="Price"
            type="number"
            value={String(price)}
            placeholder="AED0"
            onChange={(e) => handleChange("price", Number(e.target.value))}
          />
          {errors?.price && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.price.message}
            </p>
          )}
        </div>
        <div>
          <InputField
            name="discount"
            label="Discount (%)"
            type="number"
            value={String(discount)}
            placeholder="0"
            onChange={(e) => handleChange("discount", Number(e.target.value))}
          />
          {errors?.discount && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors?.discount?.message}
            </p>
          )}
        </div>
      </div>

      {/* Tax & Final Price */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            name="tax"
            label="Tax (%)"
            type="number"
            value={String(tax)}
            placeholder="%"
            onChange={(e) => handleChange("tax", Number(e.target.value))}
          />
          {errors?.tax && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.tax.message}
            </p>
          )}
        </div>
        <div>
          <InputField
            name="finalPrice"
            label="Final Price"
            type="number"
            value={String(finalPrice)}
            placeholder="AED0"
            onChange={(e) => handleChange("finalPrice", Number(e.target.value))}
          />
          {errors?.finalPrice && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.finalPrice.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
