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

  // 👇 Live watch all fields
  const watchedFields = useWatch({ control });

  // 👇 Memoize the combined form data
  const data = useMemo(() => {
    return {
      ...watchedFields,
      zipCode: Number(watchedFields.zipCode) || "",
      phoneNumber: Number(watchedFields.phoneNumber) || "",
    } as BillingFormInputs;
  }, [watchedFields]);

  // 👇 Sync live data to parent
  useMemo(() => {
    setInfo(data);
  }, [data, setInfo]);

  return (
    <form onSubmit={handleSubmit(() => {})}>
      {/* Same JSX UI code here, unchanged */}
      <div className="bg-white">
        <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold mb-4">
          Billing Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            label="Company Name"
            placeholder="Company name"
            {...register("companyName")}
          />
        </div>

        <div className="mt-2">
          <InputField
            label="Street Address"
            placeholder="Your street address"
            {...register("streetAddress")}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="flex flex-col my-1">
            <label className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700">
              Country / Region
            </label>
            <select
              {...register("country")}
              className="mt-1 p-2 2xl:p-[0.5vw] border border-[#7a7878] rounded-md text-[1rem] 2xl:text-[1.1vw]"
            >
              <option value="">Select</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
            </select>
          </div>

          <div className="flex flex-col my-1">
            <label className="text-[1rem] 2xl:text-[1.1vw] font-medium text-gray-700">
              State
            </label>
            <select
              {...register("state")}
              className="mt-1 p-2 2xl:p-[0.5vw] border border-[#7a7878] rounded-md text-[1rem] 2xl:text-[1.1vw]"
            >
              <option value="">Select</option>
              <option value="MP">MP</option>
              <option value="UP">UP</option>
            </select>
          </div>
          <div className="">
            <InputField
              label="Zip Code"
              placeholder="Zip Code"
              type="number"
              {...register("zipCode")}
            />
          </div>
        </div>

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
            type="number"
            {...register("phoneNumber")}
          />
        </div>

        <div className="flex items-center mt-3 gap-1">
          <InputField
            type="checkbox"
            customClassName="mr-2 mt-5 w-5 h-5 2xl:w-[1.3vw] 2xl:h-[1.3vw] accent-purple-500"
            {...register("shipToDifferentAddress")}
          />
          <span className="text-[1rem] 2xl:text-[1.1vw] font-semibold text-gray-700 mt-3">
            Ship to a different address
          </span>
        </div>

        <div className="mt-6">
          <h2 className="text-[1rem] 2xl:text-[1.5vw] font-semibold mb-2">
            Additional Info
          </h2>
          <label className="py-2">Order Note</label>
          <textarea
            placeholder="Notes about your order, e.g. special notes for delivery"
            className="w-full px-4 py-2 border rounded-md h-24 border-gray-500 focus:border-green-500 focus:ring-green-500 text-[1rem] 2xl:text-[1.1vw]"
            {...register("orderNote")}
          />
        </div>
      </div>
    </form>
  );
}
