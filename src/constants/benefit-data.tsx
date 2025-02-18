import { EarthIcon, FeesIcon, MarketingToolsIcon, SecurePaymentIcon, SettingIcon, SupportiveIcon } from "@/features";
import { ReactNode } from "react";

interface IBenefitData {
    id: number;
    name: string;
    description: string;
    icon: ReactNode;
  }

// //////SecurePaymentIcon
// MarketingToolsIcon
// sitting
// Earth
// feesion
  
  
  export const BenefitData: IBenefitData[] = [
    {
      id: 1,
      name: 'Wide Reach',
      description: 'Access thousands of customers daily.',
      icon:<EarthIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>, 
    },
    {
      id: 2,
      name: 'Easy Setup',
      description: 'List product in just minutes.',
      icon: <SettingIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>, 
    },
    {
      id: 3,
      name: 'Secure Payments',
      description: 'Fast and reliable payouts.',
      icon: <SecurePaymentIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>,  
    },
    {
        id: 4,
        name: 'Low Fees',
        description: 'Transparent pricing with no hidden charges.',
        icon:<FeesIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>,  
      },
      {
        id: 5,
        name: 'Marketing Tools',
        description: 'Promote your products with our advanced tools.',
        icon: <MarketingToolsIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>,  
      },
      {
        id: 5,
        name: 'Supportive Community',
        description: '24/7 support for sellers.',
        icon: <SupportiveIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>,  
      },
  ];