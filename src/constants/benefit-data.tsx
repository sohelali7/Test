import { EarthIcon } from "@/features";
import { ReactNode } from "react";

interface IBenefitData {
    id: number;
    name: string;
    description: string;
    icon: ReactNode;
  }


  
  
  export const BenefitData: IBenefitData[] = [
    {
      id: 1,
      name: 'Wide Reach',
      description: 'Access thousands of customers daily.',
      icon:<EarthIcon/>, 
    },
    {
      id: 2,
      name: 'Easy Setup',
      description: 'List product in just minutes.',
      icon: <EarthIcon/>, 
    },
    {
      id: 3,
      name: 'Secure Payments',
      description: 'Fast and reliable payouts.',
      icon: <EarthIcon/>,  
    },
    {
        id: 4,
        name: 'Low Fees',
        description: 'Transparent pricing with no hidden charges.',
        icon:<EarthIcon/>,  
      },
      {
        id: 5,
        name: 'Marketing Tools',
        description: 'Promote your products with our advanced tools.',
        icon: <EarthIcon/>,  
      },
      {
        id: 5,
        name: 'Supportive Community',
        description: '24/7 support for sellers.',
        icon: <EarthIcon/>,  
      },
  ];