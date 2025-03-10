"use client";
import { Table } from "@/components";
import { vendorProductData } from "@/constants";

//product details component
export function ProductDetails() {
  // ✅ Calculate total subtotal correctly
  const totalSubtotal = vendorProductData.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );
  return (
    <section>
      {/* heading title */}
      <h1 className="text-[1.2rem] 2xl:text-[1.4vw] font-bold my-[1rem] 2xl:my-[1.2vw]">
        Product Details
      </h1>
      <div className="bg-white rounded-lg shadow-md p-5 ">
        {/* product details in table */}
        <Table
          headerStyles={{
            "Product Name": "min-w-[8rem] 2xl:min-w-[8vw]",
            SKU: "min-w-[15rem] 2xl:min-w-[15vw]",
            Quantity: "min-w-[10rem] 2xl:min-w-[10vw]",
            "Unit Price": "min-w-[10rem] 2xl:min-w-[15vw]",
            "Sub Total": "min-w-[15rem] 2xl:min-w-[15vw]",
          }}
          headers={[
            "Product Name",
            "SKU",
            "Quantity",
            "Unit Price",
            "Sub Total",
          ]}
          data={vendorProductData}
          renderCell={(item, header) => {
            switch (header) {
              case "Product Name":
                return item.products;
              case "SKU":
                return item.id;
              case "Quantity":
                return item.quantity;
              case "Unit Price":
                return `$${item.unitPrice.toFixed(2)}`;
              case "Sub Total":
                return `$${item.subtotal.toFixed(2)}`;
              default:
                return null;
            }
          }}
        />
        {/* ✅ Total Row */}
        <div className="flex justify-end bg-gray-50 py-2 pr-14 2xl:pr-[4vw] font-semibold border-t text-[1rem] 2xl:text-[1.2vw]">
          <span>Total:</span>
          <span className="ml-4 text-gray-900">
            ${totalSubtotal.toFixed(2)}
          </span>
        </div>
      </div>
    </section>
  );
}
