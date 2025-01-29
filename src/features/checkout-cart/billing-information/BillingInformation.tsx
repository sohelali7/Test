import { InputField } from "@/components";






export function BillingInformation() {
  return (
    <div className="bg-white">
      {/* Billing Information */}
      <h2 className="text-xl font-semibold mb-4">Billing Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InputField name="" label="First name" placeholder="Your first name" />
        <InputField name="" label="Last name" placeholder="Your last name" />
        <InputField name="" label="Company Name" placeholder="Company name" />
      </div>

      <div className="mt-2">
        <InputField
          name=""
          label="Street Address"
          placeholder="Your street address"
        />
      </div>

      {/* Country, State, and Zip Code */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">
            Country / Region
          </label>
          <select className="mt-1 p-2 border border-gray-300 rounded-md">
            <option>Select</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700">States</label>
          <select className="mt-1 p-2 border border-gray-300 rounded-md">
            <option>Select</option>
          </select>
        </div>
        <InputField
          name=""
          label="Zip Code"
          placeholder="Zip Code"
          type="number"
        />
      </div>

      {/* Email and Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <InputField
          name=""
          label="Email"
          placeholder="Email Address"
          type="email"
        />
        <InputField
          name=""
          label="Phone"
          placeholder="Phone number"
          type="number"
        />
      </div>

      {/* Ship to different address */}
      <div className="flex items-center mt-4">
        <InputField name="" type="checkbox" className="mr-2 mt-5" />
        <span className="text-sm text-gray-700">
          Ship to a different address
        </span>
      </div>

      {/* Additional Info */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Additional Info</h2>
        <div>
          <InputField
            name=""
            labelStyle="mb-2"
            label="Order Notes (Optional)"
            placeholder="Notes about your order, e.g. special notes for delivery"
            type="textarea"
            className="h-20 w-full resize-none overflow-auto p-2 border rounded-md"
          />
        </div>
      </div>
    </div>
  );
};
