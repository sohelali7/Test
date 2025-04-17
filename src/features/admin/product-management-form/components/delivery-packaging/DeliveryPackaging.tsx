import { InputField } from "@/components";
import { ProductFormData } from "@/constants/services";
;

/**
 * Props interface for the DeliveryPackaging component.
 */
interface DeliveryPackagingProps {
  formData?: ProductFormData; // Optional form data containing product details
  handleChange: (field: string, value: string) => void; // Function to handle input changes
}

/**
 * DeliveryPackaging Component
 * 
 * This component provides a UI section for managing delivery and packaging details.
 * It includes input fields for weight & dimensions, packaging type, shipping charges,
 * and delivery availability.
 * 
 * @component
 * @param {DeliveryPackagingProps} props - Component props including form data and handleChange function.
 */
export const DeliveryPackaging: React.FC<DeliveryPackagingProps> = ({
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      {/* Section Title */}
      <h2 className="text-lg font-semibold mb-4">Delivery & Packaging</h2>
      
      {/* Weight & Dimensions and Packaging Type */}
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
      
      {/* Shipping Charges and Delivery Availability */}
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
