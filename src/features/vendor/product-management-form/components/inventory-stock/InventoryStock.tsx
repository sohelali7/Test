import { InputField } from "@/components";
// import { ProductFormData } from "@/constants/services";

/**
 * Props interface for InventoryStock component.
 */
interface InventoryStockProps {
  /** Form data containing product inventory details */
  // formData?: ProductFormData;
  /** Function to handle input field changes */
  handleChange: (field: string, value: string) => void;
    stockQuantity:string
  lowStockAlert:string
  // manageStock:string
  
}

/**
 * InventoryStock Component
 * 
 * This component renders a form section for managing product inventory and stock.
 * It includes fields for stock quantity, low stock alert, manage stock, and barcode/QR code.
 * 
 * @component
 * @param {InventoryStockProps} props - The component props.
 * @returns {JSX.Element} The rendered component.
 */
export const InventoryStock: React.FC<InventoryStockProps> = ({
  handleChange,
  stockQuantity,
  lowStockAlert,
  // manageStock,

}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className=" text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-1">Inventory & Stock</h2>

      {/* Stock Quantity & Low Stock Alert */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="stockQuantity"
          label="Stock Quantity"
          type="number"
          value={stockQuantity}
          placeholder="0"
          onChange={(e) => handleChange("stockQuantity", e.target.value)}
        />
        <InputField
          name="lowStockAlert"
          label="Low Stock Alert"
          value={lowStockAlert}
          type="number"
          placeholder="AED0"
          onChange={(e) => handleChange("lowStockAlert", e.target.value)}
        />
      </div>  

      {/* Manage Stock & Barcode/QR Code */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="manageStock"
          label="Manage Stock"
          // value={manageStock}
          type="number"
          placeholder="0"
          onChange={(e) => handleChange("manageStock", e.target.value)}
        />
        <InputField
          name="barcode"
          label="Barcode/QR Code"
          type="text"
          placeholder="Enter Code"
          onChange={(e) => handleChange("barcode", e.target.value)}
        />
      </div> 
    </div>
  );
};
