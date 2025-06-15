/**
 * OrderHistoryDetails Component
 *
 * This component displays the order history details including order items,
 * billing and shipping addresses, order date, progress status, and total payment breakdown.
 *
 * @param {Object} props - Component props
 * @param {TgetOrderDetailResponseData} props.data - Order details data containing customer and order information
 *
 * @returns {JSX.Element} - A component rendering order history details
 */

"use client";

import { useState } from "react";
import { IOrderItem, TgetOrderDetailResponseData } from "@/services";
import {
  AddressCard,
  OrderDetails,
  OrderTotalPayment,
  ProgressBar,
} from "./components";
import { formatDateTime } from "@/utils";
import { ReturnProduct } from "../return-product";

interface CustomerDetailsProps {
  data: TgetOrderDetailResponseData;
}

export function OrderHistoryDetails({ data }: CustomerDetailsProps) {
  // State to manage products in the order
  const [orderItem, setOrderItem] = useState<IOrderItem[]>(() => {
    const uniqueItems = new Map();
    (data.orderItems ?? []).forEach((item) => {
      uniqueItems.set(item.productId.id, item);
    });
    return Array.from(uniqueItems.values());
  });
  
  // State to store discount percentage (default: 0)
  const [discount] = useState<number>(0);

  // Calculate subtotal price (sum of all product prices * quantity)
  const subtotal: number = orderItem?.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  // Calculate total price after applying discount
  const total: number = subtotal - subtotal * discount;

  if (!data) return <div>No customer details available</div>;
  console.log("orderdetails----->", data.billingAddress.addressLine1);
  return (
    <div className="pb-[15rem] 2xl:pb-[15vw]">
      <div className="w-full bg-white p-4 md:p-6 rounded-lg shadow-lg">
        <div className="flex flex-col md:flex-row justify-start items-center py-2 2xl:py-[0.5vw]">
          <h2 className="text-[1.2rem] 2xl:text-[1.5vw] font-semibold text-purple-700 ">
            Order History
          </h2>
          <span className="pl-4 text-[1rem] 2xl:text-[1.3vw] font-semibold">
            {formatDateTime(data?.orderDate, "datetime")}
          </span>
        </div>
        {/* Progress bar for order status */}
        <div className="py-2 2xl:py-[0.5vw]">
          <ProgressBar />
        </div>
        {/* Order details including items list */}
        <OrderDetails orderItems={orderItem} setOrderItems={setOrderItem} />
        <div className="flex flex-col xl:flex-row justify-start lg:justify-between items-start xl:items-center py-[4rem]">
          {/* Billing and Shipping Address */}
          <div className="flex flex-col md:flex-row gap-2 2xl:gap-[1vw]">
            <AddressCard
              title={"Billing Address"}
              name={data?.billingAddress.fullName}
              address={data.billingAddress.addressLine1}
              email={data.billingAddress.email}
              phone={data.billingAddress.phone}
            />
            <div className="md:border-r" />
            <AddressCard
              title={"Shipping Address"}
              name={data?.customerId?.name}
              address={data.customerId.address}
              email={data.customerId.email}
              phone={data.customerId.phoneNumber}
            />
          </div>
          {/* Order total payment summary */}
          <div className="gap-2 2xl:gap-[1vw]">
            <OrderTotalPayment
              data={data}
              subtotal={subtotal}
              discount={discount}
              total={total}
            />
          </div>
        </div>
        <ReturnProduct data={data} />
      </div>
    </div>
  );
}
