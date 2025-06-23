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
    <form className="w-[15.2rem] md:w-[42.2rem] lg:w-[56.5rem] h-[30rem] bg-white p-6 rounded-[10px] shadow-2xl">
      {/* Service Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-[5rem] h-[5rem] rounded-[10px] overflow-hidden">
          <Image
            src={ImageRegistry.CleaningServices}
            alt=""
            width={400}
            height={200}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="text-black font-bold text-lg">Care Services</h3>
      </div>

      {/* Package List */}
      <div className="flex flex-col">
        <h2 className="font-bold text-lg mb-2">Packages</h2>
        <div className="overflow-y-auto max-h-[44vh] pr-2">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="w-full bg-[#F9F9FC] p-4 rounded-lg mb-2 flex items-start gap-3"
            >
              <div className="flex justify-between w-full">
                <div>
                  <h3 className="text-black font-bold">{pkg?.name}</h3>
                  <p className="text-gray-600 text-sm">{pkg.description}</p>
                  <span className="font-bold">{pkg.duration}</span>
                </div>
                <div className="">
                  <input
                    type="checkbox"
                    value={pkg.id}
                    {...register("services")}
                    className="mt-1"
                  />
                  <span className="text-purple-400 font-bold pl-4">
                    AED{pkg.price}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <Button
            customeclass=""
            variant="teal"
            title={`Go With Packages ${totalPrice}`}
            type="button" // changed from "submit" to "button"
            disabled={selectedServices.length === 0}
            onClick={handleNavigate}
          />
        </div>
      </div>
    </form>
  );
}
