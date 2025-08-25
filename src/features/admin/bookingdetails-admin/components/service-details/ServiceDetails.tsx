"use client";
import { Table } from "@/components";
// import { vendorServiceData } from "@/constants";
import { TAdminGetBookingDetailsResponseData } from "@/services";
import { formatDate } from "@/services/apis/helpers";
import Image from "next/image";
import { useState } from "react";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";

//interface for booking prop data
interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData[];
}
//service details component
export function ServiceDetails({ data }: IBookingDetailsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const togglePackage = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <section>
      {/* heading title */}
      <h1 className="text-[1.2rem] 2xl:text-[1.4vw] font-bold my-[1rem] 2xl:my-[1.2vw]">
        Service Details
      </h1>
      <div className="bg-white rounded-lg shadow-md p-5">
        {/* service details in table */}
        <Table
          headerStyles={{
            "Service Name": "min-w-[14rem] 2xl:min-w-[14vw]",
            Date: "min-w-[8rem] 2xl:min-w-[10vw]",
            "Arrival Time": "min-w-[8rem] 2xl:min-w-[10vw]",
            "Service Time": "min-w-[8rem] 2xl:min-w-[8vw]",
            Subtotal: "min-w-[8rem] 2xl:min-w-[10vw] ",
          }}
          headers={[
            "Service Name",
            "Date",
            "Arrival Time",
            "Service Time",
            "Subtotal",
          ]}
          data={data}
          renderCell={(item, header) => {
            switch (header) {
              case "Service Name":
                return (
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-2">
                      <div className="w-12 h-12 2xl:w-[3vw] 2xl:h-[3vw]">
                        <Image
                          src={item?.subservices[0]?.image}
                          alt={item.subservices[0]?.name}
                          width={150}
                          height={100}
                          className="w-full h-full rounded object-contain"
                        />
                      </div>
                      <span className="font-semibold">
                        {item.subservices[0]?.name}
                      </span>
                    </div>
                    <div className="mt-2 text-left text-gray-600">
                      <strong className="block">Packages</strong>
                      {item?.packages.map((pkg, index) => (
                        <div key={index} className="mb-2">
                          {/* Header Row */}
                          <div
                            onClick={() => togglePackage(index)}
                            className="flex items-center space-x-2 text-gray-500 cursor-pointer"
                          >
                            {openIndex === index ? (
                              <IoIosArrowDown className="w-4 h-4 2xl:w-[1vw] 2xl:h-[1vw] text-customLightPurple font-bold" />
                            ) : (
                              <IoIosArrowForward className="w-4 h-4 2xl:w-[1vw] 2xl:h-[1vw] text-customLightPurple font-bold" />
                            )}
                            <span className="font-medium">{pkg.name}</span>
                          </div>

                          {/* Expanded Content */}
                          {openIndex === index && (
                            <div className="ml-6 mt-1 text-sm text-gray-600 space-y-1">
                              <p>
                                <strong>Description:</strong> {pkg.description}
                              </p>
                              <p>
                                <strong>Rating:</strong> {pkg.rating}
                              </p>
                              <p>
                                <strong>Duration:</strong> {pkg.duration}
                              </p>
                              <p>
                                <strong>Price:</strong> ₹{pkg.price}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              case "Date":
                return formatDate(item?.orderDate);
              case "Arrival Time":
                return item?.arrivalTime;
              case "Service Time":
                return item?.serviceTime;
              case "Subtotal":
                return (
                  <div className="font-semibold text-gray-800">
                    AED {Number(item?.subtotal).toFixed(2)}
                  </div>
                );
              default:
                return null;
            }
          }}
        />

        {/* Total Row */}
        <div className="flex  justify-end bg-gray-50 p-4 font-semibold border-t text-[1rem] 2xl:text-[1.2vw]">
          <span>Total:</span>
          <span className="ml-4 text-gray-900">
            AED{" "}
            {Array.isArray(data) && data.length > 0
              ? data[0]?.subtotal
              : "0.00"}
          </span>
        </div>
      </div>
    </section>
  );
}
