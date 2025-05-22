import { InputField } from "@/components";
import { ProductFormData } from "@/services";

/**
 * Props interface for the DeliveryPackaging component.
 */
interface DeliveryPackagingProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}

/**
 * DeliveryPackaging Component
 */
export const DeliveryPackaging: React.FC<DeliveryPackagingProps> = ({
  formData,
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">Delivery & Packaging</h2>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="weightDimension"
          label="Weight & Dimensions"
          type="number"
          placeholder="0"
          value={formData?.weightDimension?.toString() || ""}
          onChange={(e) => handleChange("weightDimension", e.target.value)}
        />
        <InputField
          name="packagingtype"
          label="Packaging Type"
          type="text"
          placeholder="Enter packaging type"
          value={formData?.packagingType || ""}
          onChange={(e) => handleChange("packagingType", e.target.value)}
        />
      </div>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="shippingCharges"
          label="Shipping Charges"
          type="number"
          placeholder="AED"
          value={formData?.shippingCharges?.toString() || ""}
          onChange={(e) => handleChange("shippingCharges", e.target.value)}
        />
        <InputField
          name="deliveryAvailable"
          label="Delivery Availability"
          type="number"
          placeholder="0"
          required
          value={
            typeof formData?.deliveryAvailable === "boolean"
              ? formData.deliveryAvailable.toString()
              : formData?.deliveryAvailable?.toString() || ""
          }
          onChange={(e) => handleChange("deliveryAvailable", e.target.value)}
        />
      </div>
    </div>
  );
};
