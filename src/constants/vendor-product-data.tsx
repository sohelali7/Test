//interface for product data
  interface IProduct {
    id: string;
    products: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }

  
//custom data for product
  export const vendorProductData: IProduct[] = [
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