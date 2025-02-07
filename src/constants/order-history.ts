export interface Order {
  id: number;
  orderId: string;
  date: string;
  total: number;
  status: "Pending" | "In Progress" | "Completed" | "Cancelled";
  action: string;
}

// Sample data (minimum 5 rows)
export const ordersHistoryData: Order[] = [
  {
    id: 1,
    orderId: "#ORD001",
    date: "2024-02-05",
    total: 100,
    status: "In Progress",
    action: "View Details",
  },
  {
    id: 2,
    orderId: "#ORD002",
    date: "2024-02-04",
    total: 250,
    status: "Pending",
    action: "Track Order",
  },
  {
    id: 3,
    orderId: "#ORD003",
    date: "2024-02-03",
    total: 320,
    status: "Completed",
    action: "Download Invoice",
  },
  {
    id: 4,
    orderId: "#ORD004",
    date: "2024-02-02",
    total: 200,
    status: "Cancelled",
    action: "Reorder",
  },
  {
    id: 5,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
  {
    id: 6,
    orderId: "#ORD004",
    date: "2024-02-02",
    total: 200,
    status: "Cancelled",
    action: "Reorder",
  },
  {
    id: 7,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
  {
    id: 8,
    orderId: "#ORD004",
    date: "2024-02-02",
    total: 200,
    status: "Cancelled",
    action: "Reorder",
  },
  {
    id: 9,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
  {
    id: 10,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
  {
    id: 11,
    orderId: "#ORD004",
    date: "2024-02-02",
    total: 200,
    status: "Cancelled",
    action: "Reorder",
  },
  {
    id: 12,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
  {
    id: 13,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
  {
    id: 14,
    orderId: "#ORD004",
    date: "2024-02-02",
    total: 200,
    status: "Cancelled",
    action: "Reorder",
  },
  {
    id: 15,
    orderId: "#ORD005",
    date: "2024-02-01",
    total: 100,
    status: "Pending",
    action: "View Details",
  },
];
