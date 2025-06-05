"use client";

import { useState } from "react";
import { Button, Dropdown } from "@/components";
import { ReturnProductIcon, RightCircleIcon } from "@/features";
import { Link, UploadIcon } from "lucide-react";

export function ReturnProduct() {
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
//   const [,setSelectedFile] = useState<File | null>(null);

  function handleSelectStock(value: string): void {
    console.log("Selected value:", value);
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file && file.size <= 5 * 1024 * 1024) {
    } else {
      alert("File size must be less than 5MB.");
    }
  }

  function handleSubmitRequest() {
    // Simulate submission logic here
    setIsSubmitted(true);
  }

  return (
    <div className="p-8 space-y-6 w-full">
      {!isSubmitted && (
        <>
          {/* Button to toggle return form */}
          <Button
            variant="skyBlue"
            title="Return Product"
            customeclass="rounded-xl"
            leftIcon={<ReturnProductIcon customSize="h-12 w-12" />}
            onClick={() => setShowForm(!showForm)}
          />

          {/* Return Form */}
          {showForm && (
            <div className="space-y-6">
              <div className="sm:flex justify-start gap-14">
                {/* Left Side */}
                <div className="sm:w-[40%]">
                  <h2 className="text-lg font-semibold mb-2 2xl:text-[1vw]">
                    Reason for Return
                  </h2>
                  <Dropdown
                    options={[
                      "Product not as described",
                      "Damaged",
                      "Wrong item sent",
                    ]}
                    onSelect={handleSelectStock}
                    placeholder="Product not as described"
                  />
                  <div className="w-full pt-6">
                    <h2 className="text-lg font-semibold mb-2 2xl:text-[1vw]">
                      Additional Comments
                    </h2>
                    <textarea
                      className="w-full h-36 2xl:h-[13vw] border border-gray-300 rounded-xl p-3 2xl:text-[1vw]"
                      placeholder="Additional Comments"
                    />
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex-1 sm:w-[50%] space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-2 2xl:text-[1vw]">
                      Preferred Resolution
                    </h2>
                    <Dropdown
                      options={["Refund", "Replacement", "Store Credit"]}
                      onSelect={handleSelectStock}
                      placeholder="Refund"
                    />
                  </div>

                  <div className="w-full">
                    <h2 className="text-lg 2xl:text-[1vw] font-semibold mb-2">
                      Upload Image
                    </h2>
                    <label className="w-full h-36 2xl:h-[13vw] border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center bg-gray-50 2xl:gap-2">
                      <UploadIcon className="w-6 h-6 2xl:w-8 2xl:h-8 text-gray-400" />
                      <span className="text-gray-500 text-sm 2xl:text-[1vw]">
                        Upload your photo
                      </span>
                      <span className="text-red-400 text-xs 2xl:text-[1vw]">
                        Supported: JPG, PNG, PDF – Max 5MB
                      </span>
                      <input
                        type="file"
                        accept=".jpg,.png,.pdf"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div>
                <Button
                  variant="skyBlue"
                  title="Submit Request"
                  customeclass="rounded-xl"
                  onClick={handleSubmitRequest}
                />
              </div>
            </div>
          )}
        </>
      )}

      {/* Confirmation Message - only show if submitted */}
      {isSubmitted && (
        <div className="p-5 sm:p-10 bg-[#F6F6F6] rounded-2xl border">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-7">
              <div className="rounded-full h-14 w-14 flex items-center justify-center mx-auto sm:mx-0">
                <RightCircleIcon
                  fill="#00B207"
                  customSize="2xl:h-24 2xl:w-24"
                />
              </div>
              <div>
                <h2 className="font-semibold text-xl 2xl:text-3xl text-center sm:text-left">
                  Refund Request Submitted Successfully
                </h2>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-center sm:items-start mt-2 sm:mt-0">
                  <h2 className="underline text-customLightPurple text-lg 2xl:text-2xl">
                    Status: Pending
                  </h2>
                  <Link
                    href="/admin/refund-details"
                    className="underline text-[#573CF4] text-lg 2xl:text-2xl"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>

            <h2 className="font-semibold text-xl text-center sm:text-right 2xl:text-3xl">
              #RF-394820
            </h2>
          </div>

          <div className="mt-5">
            <p className="text-base sm:text-xl text-center sm:text-left 2xl:text-2xl">
              Your concern has been registered. Once the vendor confirms the
              payment, your refund will be initiated.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
