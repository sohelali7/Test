import { InputField } from "@/components";
import { ProductFormData } from "../../AddProductForm";

interface DeliveryPackagingProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}

export const DeliveryPackaging: React.FC<DeliveryPackagingProps> = ({
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">Delivery & Packaging</h2>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="stockquanity"
          label="Weight & Dimensions"
          type="number"
          placeholder="0"
          onChange={(e) => handleChange("Price", e.target.value)}
        />
        <InputField
          name="packagingtype"
          label="Packaging Type"
          type="number"
          placeholder="0"
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="shippingcharges"
          label="Shipping Charges"
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("Price", e.target.value)}
        />
        <InputField
          name="deliveryavailability"
          label="Delivery Availability"
          type="number"
          placeholder="AED0"
          required
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div>
    </div>
  );
};
