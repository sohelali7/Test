import { InputField } from "@/components";
import { ProductFormData } from "../../AddProductForm";

interface InventoryStockProps {
     formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}

export const InventoryStock: React.FC<InventoryStockProps> = ({
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-1">Inventory & Stock</h2>
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="stockquanity"
          label="Stock Quanity"
          type="number"
          placeholder="0"
          onChange={(e) => handleChange("Price", e.target.value)}
        />
        <InputField
          name="Final Price"
          label="Low Stock Alert"
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div>  
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="managestock"
          label="Manage Stock "
          type="number"
          placeholder="0"
          onChange={(e) => handleChange("Price", e.target.value)}
        />
        <InputField
          name="Final Price"
          label="Barcode/QR code"
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("discount", e.target.value)}
        />
      </div> 
    </div>
  );
};
