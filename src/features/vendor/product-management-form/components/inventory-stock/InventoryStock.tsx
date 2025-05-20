import { InputField } from "@/components";

interface InventoryStockProps {
  handleChange: (field: string, value: string | number | boolean) => void;
  stockQuantity: number;
  lowStockAlert: number;
  manageStock: boolean;
}

export const InventoryStock: React.FC<InventoryStockProps> = ({
  handleChange,
  stockQuantity,
  lowStockAlert,
  manageStock,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-1">
        Inventory & Stock
      </h2>

      {/* Stock Quantity & Low Stock Alert */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          name="stockQuantity"
          label="Stock Quantity"
          type="number"
          value={String(stockQuantity)}
          placeholder="0"
          onChange={(e) =>
            handleChange("stockQuantity", Number(e.target.value))
          }
        />

        <InputField
          name="lowStockAlert"
          label="Low Stock Alert"
          type="number"
          value={String(lowStockAlert)}
          placeholder="AED0"
          onChange={(e) =>
            handleChange("lowStockAlert", Number(e.target.value))
          }
        />
      </div>

      {/* Manage Stock & Barcode/QR Code */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <InputField
            name="manageStock"
            label="manage Stock"
            type="number"
            value={String(manageStock)}
            placeholder="AED0"
            onChange={(e) =>
              handleChange("manageStock", Number(e.target.value))
            }
          />
        </div>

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
