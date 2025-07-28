"use client";

import { useForm } from "react-hook-form";
import Image from "next/image";
import { ImageRegistry } from "@/constants";
import { Button } from "@/components";
import { useRouter } from "next/navigation";
import { IPackage, useServiceStore } from "@/services";

interface IPackagesProps {
  data: IPackage[];
}
export function CleanServiceModel({ data: packages }: IPackagesProps) {
  const router = useRouter();
  const { addItem } = useServiceStore();
  const { register, watch } = useForm();
  const selectedServices = watch("services") || [];

  const totalPrice = packages.reduce((acc: number, curr) => {
    return selectedServices.includes(curr.id) ? acc + Number(curr.price) : acc;
  }, 0);

  const handleNavigate = () => {
    addItem({ packages: selectedServices });
    router.push("/services-date");
  };

  return (
    <form className="w-full  rounded-xl 2xl:rounded-[0.75vw]">
      {/* Service Header */}
      <div className="flex items-center 2xl:gap-[0.5vw] gap-2 mb-4 2xl:mb-[1vw]">
        <div className="w-[6rem] h-[6rem] 2xl:w-[6vw] 2xl:h-[6vw] rounded-xl 2xl:rounded-[0.75vw] overflow-hidden">
          <Image
            src={ImageRegistry.CleaningServices}
            alt=""
            width={400}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-black font-bold text-3xl 2xl:text-[2.225vw]">Care Services</h3>
      </div>

      {/* Package List */}
      <div className="flex flex-col pt-2">
        <h2 className="font-bold text-lg 2xl:text-[2vw] 2xl:mb-[0.5vw] mb-2">Packages</h2>
        <div className=" overflow-y-auto max-h-[44vh] py-2 2xl:py-[0.5vw] pr-2 2xl:pr-[0.5vw]">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="w-full bg-mediumGray p-4 rounded-lg mb-2 2xl:p-[1vw] 2xl:mb-[0.5vw] flex items-start gap-3 2xl:gap-[0.75vw] 2xl:rounded-[0.5vw]"
            >
              <div className="flex justify-between w-full">
                <div>
                  <h3 className="text-black text-xl 2xl:text-[1.5vw] 2xl:leading-[2vw] font-bold">{pkg?.name}</h3>
                  <p className="text-customButton text-sm 2xl:text-[1vw] 2xl:leading-[1vw]">{pkg.description}</p>
                  <span className="font-normal text-priceColor text-sm 2xl:text-[0.875vw] 2xl:leading-[2vw]">{pkg.duration}</span>
                </div>
                <div className="text-lg flex gap-2 2xl:gap-[0.5vw] justify-center sm:items-center  text-center items-end 2xl:text-[1vw]">
                  <div className="flex justify-start items-center gap-2">
                    <input
                    type="checkbox"
                    value={pkg.id}
                    {...register("services")}
                    className="h-6 w-5 2xl:h-[1.25vw] 2xl:w-[1.25vw]"
                  />
                    <span className="text-cardViolet font-bold  ">
                      AED{pkg.price}
                    </span></div>
                </div>
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <div className="flex justify-end items-end  2xl:p-[0.5vw]">
            <Button
              customeclass=""
              variant="teal"
              title={`Go With Packages ${totalPrice}`}
              type="button" // changed from "submit" to "button"
              disabled={selectedServices.length === 0}
              onClick={handleNavigate}
            /></div>
        </div>
      </div>
    </form>
  );
}
