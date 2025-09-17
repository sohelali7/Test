"use client";
import { Dropdown, InputField } from "@/components";
import { useForm, useWatch } from "react-hook-form";
import { useMemo } from "react";

type BillingFormInputs = {
  firstName: string;
  lastName: string;
  companyName: string;
  streetAddress: string;
  zipCode: number;
  email: string;
  phoneNumber: number;
  shipToDifferentAddress: string;
  message: string;
  country: string;
  state: string;
  deliveryMethod: string;
  orderNote: string;
};

interface Props {
  setInfo: (info: BillingFormInputs) => void;
}

export function BillingInformation({ setInfo }: Props) {
  const { register, control, handleSubmit, setValue } =
    useForm<BillingFormInputs>();

  const state = [
    "Deira",
    "Bur Dubai",
    "Dubai Marina",
    "Jumeirah",
    "Jumeirah Lake Towers (JLT)",
    "Business Bay",
    "Downtown Dubai",
    "Al Barsha",
    "Al Quoz",
    "Dubai Silicon Oasis",
    "Dubai Sports City",
    "Jumeirah Village Circle (JVC)",
    "International City",
    "Dubai Investment Park (DIP)",
    "Al Nahda",
    "Mirdif",
    "Al Qusais",
    "Palm Jumeirah",
    "Arabian Ranches",
    "The Springs",
    "The Greens",
    "Discovery Gardens",
    "Motor City",
    "Emirates Hills",
    "Satwa",
    "Karama",
    "Al Rigga",
    "Al Muraqqabat",
    "Umm Suqeim",
    "Al Twar",
    "Ras Al Khor",
    "Dubai Festival City",
  ];

  //  Live watch all fields
  const watchedFields = useWatch({ control });

  //  Memoize the combined form data
  const data = useMemo(() => {
    return {
      ...watchedFields,
      zipCode: Number(watchedFields.zipCode) || "",
      phoneNumber: Number(watchedFields.phoneNumber) || "",
    } as BillingFormInputs;
  }, [watchedFields]);

  //  Sync live data to parent
  useMemo(() => {
    setInfo(data);
  }, [data, setInfo]);

  return (
    <form onSubmit={handleSubmit(() => {})}>
      <div className="bg-white">
        <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold mb-4 2xl:mb-[1vw]">
          Billing Information
        </h2>

        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 2xl:gap-[1vw] ">
          <InputField
            label="First name"
            placeholder="Your first name"
            {...register("firstName")}
          />
          <InputField
            label="Last name"
            placeholder="Your last name"
            {...register("lastName")}
          />
          <InputField
            label="Company Name(optional)"
            placeholder="Company name"
            {...register("companyName")}
          />
        </div>

        {/* Address */}
        <div className="mt-2 2xl:mt-[0.5vw]">
          <InputField
            label="Street Address"
            placeholder="Your street address"
            {...register("streetAddress")}
          />
        </div>

        {/* Country / State / Zip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 2xl:gap-[1vw] mt-4">
          {/* ✅ Custom Dropdown for Country */}
          <div className="flex flex-col my-1">
            <label className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700 mb-1">
              Country / Region
            </label>
            <Dropdown
              options={["Dubai"]} // you can add more countries later
              placeholder="Select Country"
              selected={watchedFields.country}
              onSelect={(value) => setValue("country", value)}
              className="h-[5rem] "
            />
          </div>

          {/* ✅ Custom Dropdown for State */}
          <div className="flex flex-col my-1">
            <label className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700 mb-1">
              State
            </label>
            <Dropdown
              options={state}
              placeholder="Select State"
              selected={watchedFields.state}
              onSelect={(value) => setValue("state", value)}
              className="h-20 2xl:h-[5vw]"
            />
          </div>

          <div>
            <InputField
              label="Zip Code"
              placeholder="Zip Code"
              type="text"
              maxLength={6}
              inputMode="numeric"
              {...register("zipCode")}
            />
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <InputField
            label="Email"
            placeholder="Email Address"
            type="email"
            {...register("email")}
          />
          <InputField
            label="Phone"
            placeholder="Phone number"
            type="tel"
            inputMode="numeric"
            {...register("phoneNumber")}
          />
        </div>
      </div>
    </form>
  );
}
