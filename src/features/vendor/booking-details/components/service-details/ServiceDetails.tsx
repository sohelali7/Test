"use client";
import { Table } from "@/components";
import { ImageRegistry } from "@/constants";
import Image, { StaticImageData } from "next/image";
import { IoIosArrowForward } from "react-icons/io";

interface IServiceItem {
  id: string;
  name: string;
  image: StaticImageData;
  packages: string[];
  date: string;
  arrivalTime: string;
  serviceTime: string;
  subtotal: number;
}

//service details component
export function ServiceDetails() {

  //custom service details data
  const serviceData: IServiceItem[] = [
    {
      id: "svc-001",
      name: "Deep Cleaning",
      image: ImageRegistry.CleaningServices,
      packages: ["Deep Cleaning", "Sofa Cleaning"],
      date: "01/17/2025",
      arrivalTime: "09:30 PM",
      serviceTime: "2 Hrs",
      subtotal: 18.0,
    },
    {
      id: "svc-002",
      name: "Carpet Cleaning",
      image: ImageRegistry.CleaningServices,
      packages: ["Carpet Shampoo", "Stain Removal"],
      date: "01/20/2025",
      arrivalTime: "11:00 AM",
      serviceTime: "1.5 Hrs",
      subtotal: 25.0,
    },
  ];

  // ✅ Calculate total subtotal correctly
  const totalSubtotal = serviceData.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  return (
    <section>
      <h1 className="text-[1.2rem] 2xl:text-[1.4vw] font-bold my-[1rem] 2xl:my-[1.2vw]">
        Service Details
      </h1>
      <div className="bg-white rounded-lg shadow-md p-5">
        <Table
          headerStyles={{
            "Service Name": "min-w-[14rem] 2xl:min-w-[14vw]",
            Date: "min-w-[10rem] 2xl:min-w-[10vw]",
            "Arrival Time": "min-w-[10rem] 2xl:min-w-[10vw]",
            "Service Time": "min-w-[8rem] 2xl:min-w-[8vw]",
            Subtotal: "min-w-[10rem] 2xl:min-w-[10vw] text-right",
          }}
          headers={[
            "Service Name",
            "Date",
            "Arrival Time",
            "Service Time",
            "Subtotal",
          ]}
          data={serviceData}
          renderCell={(item, header) => {
            switch (header) {
              case "Service Name":
                return (
                  <div className="flex flex-col">
                    <div className="flex items-center space-x-2">
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded"
                      />
                      <span className="font-semibold">{item.name}</span>
                    </div>
                    <div className="mt-2 text-left text-gray-600">
                      <strong className="block">Packages</strong>
                      {item.packages.map((pkg, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2 text-gray-500"
                        >
                          <IoIosArrowForward className="w-4 h-4 2xl:w-[1vw] 2xl:h-[1vw] text-customLightPurple font-bold" />
                          <span>{pkg}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              case "Date":
                return item.date;
              case "Arrival Time":
                return item.arrivalTime;
              case "Service Time":
                return item.serviceTime;
              case "Subtotal":
                return (
                  <div className="text-right font-semibold text-gray-800">
                    ${item.subtotal.toFixed(2)}
                  </div>
                );
              default:
                return null;
            }
          }}
        />

        {/* ✅ Total Row */}
        <div className="flex justify-end bg-gray-50 p-4 font-semibold border-t text-[1rem] 2xl:text-[1.2vw]">
          <span >Total:</span>
          <span className="ml-4 text-gray-900">
            ${totalSubtotal.toFixed(2)}
          </span>
        </div>
      </div>
    </section>
  );
}
