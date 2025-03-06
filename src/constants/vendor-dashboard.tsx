import { CoinsIcons, OngoingIcon, OrdersIcon, TotalIcons } from "@/features";
import { ReactNode } from "react";

interface IStat {
    label: string;
    value: string;
    color?: string;
    icon:ReactNode
  }
  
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
  
  //data for dashboard count
  export const stats: IStat[] = [
    { label: "Total Earning", value: "$500", color: "cardGreen",icon:<CoinsIcons  customSize="w-[1.3rem] 2xl:w-[1.5vw]"/> },
    { label: "Total Product", value: "30", color: "cardGreen",icon:<TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]"/>  },
    { label: "Total Order", value: "2400", color: "cardGreen",icon:<OrdersIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]"/>  },
    { label: "Total Sales", value: "3247", color: "cardGreen" ,icon:<OngoingIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]"/> },
  ];
  
   //data for dashboard count
  export const serviceStats: IStat[] = [
    { label: "Ongoing Services", value: "05", color: "cardViolet",icon:<OngoingIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]"/>  },
    { label: "Total Services", value: "30", color: "cardViolet",icon:<TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]"/>  },
    { label: "Total Booking", value: "2400", color: "cardViolet",icon:<OrdersIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]"/>  },
  ];
  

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