export interface IOrder {
  category: string;
  id: string;
  customer: string;
  products: string; // Product(s)
  stockQuantity: number;
  orderDate: string;
  deliveryStatus: "Pending" | "Delivered" | "Cancelled";
  total: number;
  paymentStatus: "Paid" | "Pending" | "Failed";
  status: string;
  action?: string;
}

export const productData: IOrder[] = [
  {
    id: "107",
    customer: "Rohan Kumar",
    products: "Organic Almonds",
    category: "Dry Fruits",
    stockQuantity: 5,
    orderDate: "24 May 2024",
    deliveryStatus: "Delivered",
    total: 50.0,
    paymentStatus: "Paid",
    status: "Completed",
  },
  {
    id: "101",
    customer: "Rohan Kumar",
    products: "Organic Almonds",
    category: "Dry Fruits",
    stockQuantity: 5,
    orderDate: "24 May 2024",
    deliveryStatus: "Delivered",
    total: 50.0,
    paymentStatus: "Paid",
    status: "Completed",
  },
  {
    id: "102",
    customer: "Neha Sharma",
    products: "Green Tea",
    category: "Beverages",
    stockQuantity: 7,
    orderDate: "24 May 2024",
    deliveryStatus: "Pending",
    total: 50.0,
    paymentStatus: "Pending",
    status: "Processing",
  },
  {
    id: "103",
    customer: "Amit Verma",
    products: "Chocolate Bars",
    category: "Snacks",
    stockQuantity: 8,
    orderDate: "24 May 2024",
    deliveryStatus: "Cancelled",
    total: 50.0,
    paymentStatus: "Failed",
    status: "Cancelled",
  },
  {
    id: "104",
    customer: "Sanya Mehta",
    products: "Tomatoes",
    category: "Vegetables",
    stockQuantity: 5,
    orderDate: "24 May 2024",
    deliveryStatus: "Delivered",
    total: 50.0,
    paymentStatus: "Paid",
    status: "Completed",
  },
  {
    id: "105",
    customer: "Rahul Singh",
    products: "Potato",
    category: "Vegetables",
    stockQuantity: 5,
    orderDate: "24 May 2024",
    deliveryStatus: "Pending",
    total: 50.0,
    paymentStatus: "Pending",
    status: "Processing",
  },
];
