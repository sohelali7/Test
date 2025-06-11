"use client";

import { useState } from "react";
import { Button, Dropdown } from "@/components";
import { ReturnProductIcon, RightCircleIcon } from "@/features";
import { UploadIcon } from "lucide-react";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import {
  TCustomerRefundResponseData,
  TgetOrderDetailResponseData,
  useCreateOrderRefundMutation,
  useUploadImagesToS3Mutation,
} from "@/services";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface refundSummaryprops {
  data: TgetOrderDetailResponseData;
}

type OrderFormInputs = {
  customerId: string;
  productId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  subtotal: number;
  discountAmount: number;
  shippingCharges: number;
  totalRefundAmount: number;
  reason: string;
  additionalComments: string;
  preferredResolution: string;
  refundMethod:  string;
  receiptUrl: string;
  imageUrls: string[];
  customerEmail: string;
  customerPhoneNumber: string;
  billingAddress: string;
  shippingAddress: string;
  paymentMethod: string;
  orderPlacedDate: string;
  requestDate?: string;
};

export function ReturnProduct({ data }: refundSummaryprops) {
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, ] = useState(false);
  //   const [,setSelectedFile] = useState<File | null>(null);
  const {  setValue,getValues} = useForm<OrderFormInputs>();
  const [comments, setComments] = useState("");
  const [productImage, setProductImage] = useState("");
  const router = useRouter();

  function handleSelectStock(value: string): void {
    console.log("Selected value:", value);
    setValue("preferredResolution", value);
  }

  function handleSelectProduct(value: string): void {
    console.log("Selected value:", value);
    setValue("reason", value);
  }

  // function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
  //   const file = event.target.files?.[0];
  //   if (file && file.size <= 5 * 1024 * 1024) {
  //   } else {
  //     alert("File size must be less than 5MB.");
  //   }
  // }

  const handleNavigate = () => {
    router.push("/customer/refund-details");
  };

  // function handleSubmitRequest() {
  //   // Simulate submission logic here
  //   setIsSubmitted(true);
  //   onSubmit(formData)
  // }
  const onSubmit = async (formData: OrderFormInputs) => {
    const payload = {
      customerId: data.customerId.id,
      productId: data.orderItems[0].productId.id,
      productName: data.orderItems[0].productName,
      quantity: data.orderItems[0].quantity,
      pricePerUnit: data.orderItems[0].price,
      subtotal: data.subtotal ?? 0,
      // discountAmount: data.discountAmount ?? 0,
      shippingCharges: 0,
      totalRefundAmount: formData.totalRefundAmount ?? data.totalAmount,
      reason: getValues().reason,
      additionalComments: comments,
      preferredResolution: getValues().preferredResolution,
      refundMethod: formData.refundMethod || "Refund",
      receiptUrl: productImage || "",
      imageUrls: [productImage],
      customerEmail: data.customerId.email,
      customerPhoneNumber: data.customerId.phoneNumber,
      billingAddress:
        data.customerId.billingAddress || data.deliveredAt || "N/A",
      shippingAddress: data.customerId.address,
      paymentMethod: data.paymentMethod,
      orderPlacedDate: data.orderDate,
      requestDate: new Date().toISOString(),
    };
    console.log("ooooooo----->>>>>", payload);
    onCreateRefund(payload);
  };

  const handleCreateSuccess = (data: TCustomerRefundResponseData) => {
    toast.success(data.message);
    // onreset(); // Reset form after success
  };

  /**
   * Handle inventory creation error.
   *
   * @param {IApiError} error - The error response from the API.
   */
  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  // Create inventory mutation
  const { onCreateRefund } = useCreateOrderRefundMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });
   console.log("jjjjjjjj--->",comments)
   
   const processFiles = (files: File[]) => {
     const validImages = files.filter((file) => file.type.startsWith("image/"));
     const exceededSize = validImages.some(
       (file) => file.size > 1 * 1024 * 1024
     );

     if (exceededSize) {
       alert("File size exceeds the 1MB limit. Please select smaller files.");
       return;
     }

     if (validImages.length > 0) {
       const formData = new FormData();
       validImages.forEach((file) => {
         formData.append("gallery", file);
       });
       onUploadImages(formData);
     }
   };

   const handleBrowseFiles = (e: React.ChangeEvent<HTMLInputElement>): void => {
     if (e.target.files) {
       const selectedFiles = Array.from(e.target.files);
       processFiles(selectedFiles);
     }
   };

   const { onUploadImages } = useUploadImagesToS3Mutation({
       onSuccessCallback: (uploadedUrls) => {
         // Update the displayed images with the URLs returned from S3
         
         setProductImage(uploadedUrls[0]);
       },
       onErrorCallback: (err) => {
         console.error("Error uploading images:", err.message);
       },
     });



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
                      onSelect={handleSelectProduct}
                      placeholder="Product not as described"
                    />
                    <div className="w-full pt-6">
                      <h2 className="text-lg font-semibold mb-2 2xl:text-[1vw]">
                        Additional Comments
                      </h2>
                      <textarea
                        className="w-full h-36 2xl:h-[13vw] border border-gray-300 rounded-xl p-3 2xl:text-[1vw]"
                        placeholder="Additional Comments"
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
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
                          onChange={handleBrowseFiles}
                        />
                      </label>
                      <Image
                        src={productImage}
                        alt="Profile"
                        width={200}
                        height={200}
                        className=""
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div>
                  <Button
                    type="submit"
                    variant="skyBlue"
                    title="Submit Request"
                    customeclass="rounded-xl"
                    onClick={onSubmit}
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
                  <h2 className="underline text-[#573CF4] text-lg 2xl:text-2xl">
                    Status: Pending
                  </h2>
                  <p
                    className="underline text-[#573CF4] text-lg 2xl:text-2xl cursor-pointer"
                    onClick={handleNavigate}
                  >
                    View
                  </p>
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
