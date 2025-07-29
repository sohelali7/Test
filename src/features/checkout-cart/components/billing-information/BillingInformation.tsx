import { InputField } from "@/components";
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
  const { register, control, handleSubmit } = useForm<BillingFormInputs>();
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
      {/* Same JSX UI code here, unchanged */}
      <div className="bg-white">
        <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold mb-4 2xl:mb-[1vw]">
          Billing Information
        </h2>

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

        <div className="mt-2 2xl:mt-[0.5vw]">
          <InputField
            label="Street Address"
            placeholder="Your street address"
            {...register("streetAddress")}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 2xl:gap-[1vw] mt-4 2xl;mt-[1vw]">
          <div className="flex flex-col my-1 2xl:my-[0.25vw]">
            <label className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700">
              Country / Region
            </label>
            <select
              {...register("country")}
              className="mt-1 2xl:mt-[0.25vw] p-2 2xl:p-[0.5vw] border border-[#7a7878] rounded-md 2xl:rounded-[0.375vw] text-[1rem] 2xl:text-[1.1vw]"
            >
              <option value="">Select</option>
              <option value="Dubai">Dubai</option>
              {/* <option value="India">India</option>
              <option value="USA">USA</option> */}
            </select>
          </div>

          <div className="flex flex-col my-1 2xl:my-[0.25vw]">
            <label className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700">
              State
            </label>
            <select
              {...register("state")}
              className="mt-1 2xl:mt-[0.25vw] p-2 2xl:p-[0.5vw] border border-[#7a7878] rounded-md  2xl:rounded-[0.375vw] text-[1rem] 2xl:text-[1.1vw]"
            >
              <option value="">Select</option>
              {state.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
          <div>
            <InputField
              label="Zip Code"
              placeholder="Zip Code"
              type="text"
              maxLength={6}
              inputMode="numeric"
              {...register("zipCode", {
                maxLength: {
                  value: 6,
                  message: "Zip Code must be at most 6 digits",
                },
                pattern: {
                  value: /^[0-9]*$/,
                  message: "Only digits are allowed",
                },
              })}
              onKeyDown={(e) => {
                if (
                  !/[0-9]/.test(e.key) &&
                  e.key !== "Backspace" &&
                  e.key !== "Delete" &&
                  e.key !== "ArrowLeft" &&
                  e.key !== "ArrowRight" &&
                  e.key !== "Tab"
                ) {
                  e.preventDefault();
                }
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-[1vw] mt-4 2xl:mt-[1vw]">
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
            maxLength={12}
            {...register("phoneNumber", {
              required: "Phone number is required",
              minLength: {
                value: 7,
                message: "Phone number must be at least 7 digits",
              },
              maxLength: {
                value: 12,
                message: "Phone number must be at most 12 digits",
              },
              pattern: {
                value: /^[0-9]+$/,
                message: "Only digits are allowed",
              },
            })}
            onKeyDown={(e) => {
              if (
                !/[0-9]/.test(e.key) &&
                e.key !== "Backspace" &&
                e.key !== "Delete" &&
                e.key !== "ArrowLeft" &&
                e.key !== "ArrowRight" &&
                e.key !== "Tab"
              ) {
                e.preventDefault();
              }
            }}
          />
        </div>

        <div className="flex items-center mt-3 2xl:mt-[0.75vw] gap-1 2xl:gap-[0.25vw]  ">
          <InputField
            type="checkbox"
            customClassName="mr-2 2xl:mr-[0.5vw] mt-5 2xl:mt-[1.25vw]  w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-purple-500"
            {...register("shipToDifferentAddress")}
          />
          <span className="text-[1rem] 2xl:text-[1.1vw] font-semibold text-gray-700 mt-3 2xl:mt-[0.75vw]">
            Ship to a different address
          </span>
        </div>

        <div className="mt-6 2xl:mt-[1.5vw]">
          <h2 className="text-[1rem] 2xl:text-[1.5vw] font-semibold mb-2 2xl:mb-[0.5vw]">
            Additional Info
          </h2>
          <div className="pb-2 2xl:pb-[0.5vw]">
            <label className="  text-lg 2xl:text-[1.125vw] 2xl:mb-[0.5vw]">
              Order Note (optional)
            </label>
          </div>
          <textarea
            placeholder="Notes about your order, e.g. special notes for delivery"
            className="w-full px-4 2xl:px-[1vw] py-2 2xl:py-[0.5vw] border rounded-md 2xl:rounded-[0.375vw] h-24 2xl:h-[6vw] border-gray-500 focus:border-green-500 focus:ring-green-500 text-[1rem] 2xl:text-[1.1vw]"
            {...register("orderNote")}
          />
        </div>
      </div>
    </form>
  );
}
