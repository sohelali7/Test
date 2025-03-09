"use client";
import { Table } from "@/components";

interface IProduct {
  id: string;
  products: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}


//product details component
export function ProductDetails() {

//custom data for product
  const productData: IProduct[] = [
    {
      id: "SKU12345",
      products: "Product A",
      quantity: 2,
      unitPrice: 75,
      subtotal: 150,
    },
    {
      id: "SKU67890",
      products: "Product B",
      quantity: 3,
      unitPrice: 100,
      subtotal: 300,
    },
  ];

    // ✅ Calculate total subtotal correctly
    const totalSubtotal = productData.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );
  return (
    <section>
      <h1 className="text-[1.2rem] 2xl:text-[1.4vw] font-bold my-[1rem] 2xl:my-[1.2vw]">
        Product Details
      </h1>
      <div className="bg-white rounded-lg shadow-md p-5 ">

          <Table
            headerStyles={{
              "Product Name": "min-w-[8rem] 2xl:min-w-[8vw]",
              "SKU": "min-w-[15rem] 2xl:min-w-[15vw]",
              "Quantity": "min-w-[10rem] 2xl:min-w-[10vw]",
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
            data={productData}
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
          <span className="ml-4 text-gray-900">${totalSubtotal.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
}
