
  
  interface IBooking {
    orderId: string;
    customerName: string;
    phone: string;
    address: string;
    bookingDate: string;
    amount: string;
    status: string;
    service: string;
    packages: string[];
  }
  
  

   //data for recent Booking
  export const recentBooking: IBooking = {
    orderId: "ID02012",
    customerName: "George Henery",
    phone: "+61 2020 30300",
    address: "Flat No. 12B, Sunshine Apartments, 123 Maple Street, IL",
    bookingDate: "January 17, 2025 | 9:30 AM",
    amount: "$150.00",
    status: "Pending",
    service: "Deep Cleaning",
    packages: ["Deep Cleaning", "Construction Cleaning", "Office Cleaning"],
  };