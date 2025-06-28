import { InputField } from "@/components";
import { ProductFormData } from "@/services";
import { FieldErrors } from "react-hook-form";

/**
 * Props interface for the DeliveryPackaging component.
 */
interface DeliveryPackagingProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
  errors?: FieldErrors<ProductFormData>;
}

/**
 * DeliveryPackaging Component
 */
export const DeliveryPackaging: React.FC<DeliveryPackagingProps> = ({
  formData,
  handleChange,
  errors,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw]">
      <h2 className="text-lg 2xl:text-[1.3vw] font-bold mb-4">Delivery & Packaging</h2>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            name="weightDimension"
            label="Weight & Dimensions"
            type="number"
            placeholder="0"
            value={formData?.weightDimension?.toString() || ""}
            onChange={(e) => handleChange("weightDimension", e.target.value)}
          />
          {errors?.weightDimension && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.weightDimension.message}
            </p>
          )}
        </div>
        <div>
          <InputField
            name="packagingtype"
            label="Packaging Type"
            type="text"
            placeholder="Enter packaging type"
            value={formData?.packagingType || ""}
            onChange={(e) => handleChange("packagingType", e.target.value)}
          />
          {errors?.packagingType && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.packagingType.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            name="shippingCharges"
            label="Shipping Charges"
            type="number"
            placeholder="AED"
            value={formData?.shippingCharges?.toString() || ""}
            onChange={(e) => handleChange("shippingCharges", e.target.value)}
          />
          {errors?.shippingCharges && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.shippingCharges.message}
            </p>
          )}
        </div>
        <div>
          <InputField
            name="deliveryAvailable"
            label="Delivery Availability"
            type="text"
            required
            value={String(formData?.deliveryAvailable ?? "")}
            onChange={(e) => handleChange("deliveryAvailable", e.target.value)}
          />
          {errors?.deliveryAvailable && (
            <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
              {errors.deliveryAvailable.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
