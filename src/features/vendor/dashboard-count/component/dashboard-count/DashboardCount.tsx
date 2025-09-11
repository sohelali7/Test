"use client";
import Image from "next/image";
import { CoinsIcons, OrdersIcon, TotalIcons } from "@/features";
import { DashboardCountCard } from "@/components";
import { ReactNode } from "react";
import { IconRegistry } from "@/constants";
import { WhiteCrossIcon, WhiteSuccessIcon } from "@/features/icons";
import {
  useAuthStore,
  useDashboardCountQuery,
  useUpdateBookingStatusMutation,
  useVendorMyBookingQuery,
} from "@/services";
import { formatNameDate, formatTime } from "@/services/apis/helpers";
import { toast } from "react-toastify";
import { SalesIcons } from "@/features/icons/SalesIcon";

//interface for dashboard count data
interface IStat {
  label: string;
  value: number | string;
  color?: string;
  icon: ReactNode;
}
export function DashboardCount() {
  // Fetch dashboard count
  const { data } = useDashboardCountQuery();
  const { activeSession } = useAuthStore();
  const user = activeSession?.user;
  const {
    isError,
    isLoading,
    data: bookingData,
    RefetchMyBooking,
  } = useVendorMyBookingQuery();

  // Memoize the productData to prevent unnecessary recalculations
  const productData = bookingData ?? [];

  const hasNoData = !productData;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const { onUpdateBookingStatus, isPending } = useUpdateBookingStatusMutation({
    onSuccessCallback: (response) => {
      // Show toast with response message
      toast.success(response?.message);
      RefetchMyBooking(); // Refresh table data after status update
    },
    onErrorCallback: (err) => {
      toast.error(err?.message);
    },
  });
  console.log("useVendorMyBookingQuery", productData[0]?.addservice.imageUrl);
  // Inside DashboardCount component, add this function:
  const handleStatusUpdate = (status: "Accepted" | "Rejected") => {
    const id = productData[0]?.id;
    const payload = {
      status,
    };
    // Call the mutation function to update status, if available
    onUpdateBookingStatus({ id, payload });
  };

  //data for dashboard count
  const stats: IStat[] = [
    {
      label: "Total Earning",
      value: `${data?.totalEarnings ?? 0}`,
      color: "cardGreen",
      icon: <CoinsIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Product",
      value: data?.totalProducts ?? 0,
      color: "cardGreen",
      icon: <TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Order",
      value: data?.totalOrders ?? 0,
      color: "cardGreen",
      icon: <OrdersIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Sales",
      value: data?.totalSales ?? 0,
      color: "cardGreen",
      icon: <SalesIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
  ];

  //data for dashboard count
  const serviceStats: IStat[] = [
    {
      label: "Ongoing Services",
      value: data?.ongoingServices ?? 0,
      color: "cardViolet",
      icon: <SalesIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Services",
      value: data?.totalServices ?? 0,
      color: "cardViolet",
      icon: <TotalIcons customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
    {
      label: "Total Booking",
      value: data?.totalBookings ?? 0,
      color: "cardViolet",
      icon: <OrdersIcon customSize="w-[1.3rem] 2xl:w-[1.5vw]" />,
    },
  ];
  if (shouldRenderFallback) {
    return <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />;
  }
  return (
    <div>
      {/* heading title  */}
      <div>
        <h1 className="text-[1rem] md:text-[1.4rem] 2xl:text-[1.4vw] font-bold">
          Welcome Back {user?.name}
        </h1>
        <p className="text-[1.1rem]  md:text-[1.5rem] 2xl:text-[1.5vw] font-medium text-textgraycolor">
          welcome to vendor dashboard
        </p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-4 2xl:gap-[1vw] mt-2 2xl:mt-[1.5vw]">
        {stats.map((stat, i) => (
          <DashboardCountCard
            key={i}
            id={i}
            label={stat.label}
            value={stat.value}
            color={stat.color}
            icon={stat.icon}
          />
        ))}
      </div>

      {/* Recent Booking Section */}
      <div className="flex lg:flex-row flex-col mt-4 2xl:mt-[1.2vw] gap-[1rem] w-[100%]">
        {/* Ongoing and Total Services */}
        <div className="xl:w-[24%] lg:w-[36%]">
          <div className="grid lg:grid-cols-1 md:grid-cols-2  gap-4 ">
            {serviceStats.map((stat, i) => (
              <DashboardCountCard
                key={i}
                id={i}
                label={stat.label}
                value={stat.value}
                color={stat.color}
                icon={stat.icon}
              />
            ))}
          </div>
        </div>

        <div className="bg-white  rounded-lg shadow-md p-5  lg:w-[75%]">
          <div className="flex md:flex-row flex-col justify-between md:items-center">
            <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold mb-4">
              Recent Booking
            </h2>
            <div className="">
              <p className="font-light text-[1rem] 2xl:text-[1vw]">
                Booking Date:
              </p>
              <p className="font-semibold text-[1rem] 2xl:text-[1vw]">
                {formatNameDate(productData[0]?.orderDate)} | {""}
                {formatTime(productData[0]?.arrivalTime)}
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 xl:grid-cols-3 gap-4 mt-[1rem]">
            {/* Booking Info */}
            <div className="bg-cardGray rounded-md p-4 md:p-2">
              <div className="bg-white p-3 rounded-md flex flex-col gap-2 text-left w-[12.5rem] md:w-[12rem] xl:w-[12.5rem] 2xl:w-[16vw]">
                <div className="flex items-start gap-[0.5rem] 2xl:gap-[0.5vw] 2xl:text-[0.5vw]">
                  <span className="font-light text-[0.9rem] 2xl:text-[0.9vw]">
                    Order Id:
                  </span>
                  <p className="font-semibold text-[0.9rem] 2xl:text-[0.9vw]">
                    {productData[0]?.orderId}
                  </p>
                </div>

                <div className="flex  items-start gap-[0.5rem] 2xl:gap-[0.5vw] 2xl:text-[0.5vw] text-nowrap">
                  <span className="font-light text-[0.9rem] 2xl:text-[0.9vw]">
                    Customer Name:
                  </span>
                  <p className="font-semibold text-[0.9rem] 2xl:text-[0.9vw] ">
                    {productData[0]?.customerName}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-[1rem] pt-[1rem] 2xl:pt-[1vw]">
                <p className="flex gap-2 text-[1rem] 2xl:text-[1vw]">
                  <IconRegistry.DashboardCallIcon customSize="w-[1.4rem] 2xl:w-[1.4vw]" />{" "}
                  {productData[0]?.customerPhone}
                </p>
                <p className="flex gap-2 text-[1rem] 2xl:text-[1vw]">
                  <IconRegistry.DashboardLocationIcon customSize="w-[1.4rem] 2xl:w-[1.4vw]" />{" "}
                  {productData[0]?.customerAddress}
                </p>
              </div>
            </div>
            {/* services */}
            <div className="">
              <p className="font-medium mt-2 text-[1rem] 2xl:text-[1vw] 2xl:py-[0.5vw] py-[0.5rem]">
                Service:
              </p>

              <div className="bg-cardGray p-2 rounded-md flex items-center gap-[0.5rem]">
                <div className="w-[5rem] h-[5rem] 2xl:w-[5vw]">
                  <Image
                    src={productData[0]?.addservice.imageUrl}
                    className="w-full h-full object-contain rounded-md"
                    alt="service image"
                    width={200}
                    height={100}
                  />
                </div>
                <p className="font-medium text-[0.9rem] 2xl:text-[1vw]">
                  {productData[0]?.addservice.serviceName}
                </p>
              </div>
              {/* <p className="font-medium mt-2 text-[1rem] 2xl:text-[1vw] 2xl:py-[0.5vw] py-[0.5rem]">
                Packages Added:
              </p> */}
              {/* {productData[0].packages.map((pkg, i) => (
                <>
                  <div
                    key={i}
                    className="bg-cardGray p-2 rounded-md flex items-center gap-[0.5rem]"
                  >
                    <div className="w-[2.5rem] 2xl:w-[3.5vw]">
                      <Image
                        src={pkg.image}
                        className="w-full h-full object-fill rounded-md"
                        alt="service image"
                      />
                    </div>
                    <p className="text-[0.9rem] 2xl:text-[1vw]">{pkg.name}</p>
                  </div>
                </>
              ))} */}
            </div>
            {/* Booking Details */}
            <div className="flex flex-col gap-[0.8rem]">
              <p className="text-[1rem] 2xl:text-[1.1vw] text-purple-600 font-semibold">
                AED {productData[0]?.totalAmount}
              </p>
              <p className="text-[1rem] 2xl:text-[1vw]">Total Amount</p>
              <p>
                <span className="font-light text-[1rem] 2xl:text-[1vw]">
                  Status:
                </span>
                <span className="text-yellow-500 text-[1rem] 2xl:text-[1vw]">
                  <span
                    className={`font-semibold ${
                      productData[0]?.status === "Accepted"
                        ? "text-green-500"
                        : productData[0]?.status === "Rejected"
                        ? "text-red-500"
                        : productData[0]?.status === "Pending"
                        ? "text-yellow-500"
                        : "text-gray-400"
                    }`}
                  >
                    {productData[0]?.status}
                  </span>
                </span>
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 mt-4 xl:w-[60%]">
                {/* Reject Button */}
                <button
                  disabled={isPending}
                  onClick={() => handleStatusUpdate("Rejected")}
                  className="bg-lightRed text-white py-2 px-4 rounded inline-flex items-center gap-2"
                >
                  <span className="bg-lightRed p-[0.3rem] rounded-md">
                    <WhiteCrossIcon customSize="w-[0.8rem] 2xl:w-[0.8vw]" />
                  </span>
                  <span className="text-[0.9rem] 2xl:text-[0.9vw]">Reject</span>
                </button>

                {/* Accept Button */}
                <button
                  disabled={isPending}
                  onClick={() => handleStatusUpdate("Accepted")}
                  className="bg-limeGreen text-white py-2  px-4  rounded inline-flex items-center gap-2"
                >
                  <span className="bg-limeGreen p-[0.3rem] rounded-md">
                    <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[0.8vw]" />
                  </span>
                  <span className="text-[0.9rem] 2xl:text-[0.9vw] ">Accept</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
