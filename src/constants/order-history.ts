export interface Order {
    orderId: string;
    date: string;
    total: number;
    status: "Pending" | "In Progress" | "Completed" | "Cancelled";
    action: string;
  }
  
  // Sample data (minimum 5 rows)
 export  const ordersHistoryData: Order[] = [
    {
      orderId: "#ORD001",
      date: "2024-02-05",
      total: 100,
      status: "In Progress",
      action: "View Details",
    },
    {
      orderId: "#ORD002",
      date: "2024-02-04",
      total: 250,
      status: "Pending",
      action: "Track Order",
    },
    {
      orderId: "#ORD003",
      date: "2024-02-03",
      total: 320,
      status: "Completed",
      action: "Download Invoice",
    },
    {
      orderId: "#ORD004",
      date: "2024-02-02",
      total: 200,
      status: "Cancelled",
      action: "Reorder",
    },
    {
      orderId: "#ORD005",
      date: "2024-02-01",
      total: 100,
      status: "Pending",
      action: "View Details",
    },
  ];