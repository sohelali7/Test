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
  refundMethod: string;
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { setValue, getValues } = useForm<OrderFormInputs>();
  const [comments, setComments] = useState("");
  const [productImage, setProductImage] = useState("");
  const [refundViewId, setRefundViewId] = useState("");
  const router = useRouter();

  const handleCreateSuccess = (data: TCustomerRefundResponseData) => {
    toast.success(data.message);
    setRefundViewId(data.data.id as string);
    setIsSubmitted(true);
  };

  const handleCreateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateRefund } = useCreateOrderRefundMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });

  function handleSelectStock(value: string): void {
    setValue("preferredResolution", value);
  }

  function handleSelectProduct(value: string): void {
    setValue("reason", value);
  }

  const handleNavigate = () => {
    router.push(`/customer/return-product/${refundViewId}`);
  };

  const onSubmit = async () => {
    try {
      for (const item of data.orderItems) {
        const subtotal = item.quantity * item.price;
        const totalRefundAmount = getValues().totalRefundAmount || subtotal;

        const payload = {
          orderId: data.id,
          customerId: data.customerId.id,
          productId: item.productId.id,
          productName: item.productId.name,
          quantity: item.quantity,
          pricePerUnit: item.price,
          subtotal,
          discountAmount: 0,
          shippingCharges: 0,
          totalRefundAmount,
          reason: getValues().reason,
          additionalComments: comments,
          preferredResolution: getValues().preferredResolution,
          refundMethod: getValues().refundMethod || "Refund",
          receiptUrl: productImage || "",
          imageUrls: [productImage],
          customerEmail: data.customerId.email,
          customerPhoneNumber: data.customerId.phoneNumber,
          billingAddress: data.billingAddress.addressLine1,
          shippingAddress: data.billingAddress.addressLine1,
          paymentMethod: data.paymentMethod,
          orderPlacedDate: data.orderDate,
          requestDate: new Date().toISOString(),
        };

        // console.log("Payload --->", payload);
        await onCreateRefund(payload);
      }
    } catch (error) {
      console.error("Error during refund submission:", error);
      toast.error("Something went wrong while submitting refund request.");
    }
  };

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
      setProductImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });

  return (
    <div className="p-4 2xl:p-[1vw] space-y-6 w-full">
      {!isSubmitted && (
        <>
          <Button
            variant="skyBlue"
            title="Return Product"
            customeclass="rounded-xl"
            leftIcon={<ReturnProductIcon customSize="h-12 w-12" />}
            onClick={() => setShowForm(!showForm)}
          />

          {showForm && (
            <div className="space-y-6">
              <div className="sm:flex justify-start gap-10 2xl:gap-[2.5vw]">
                <div className="sm:w-[40%] flex gap-2 2xl:gap-[0.5vw] flex-col">
                  <h2 className="text-[1rem] font-semibold  2xl:text-[1vw]">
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
                  <div className="w-full pt-6 2xl:pt-[1.5vw]">
                    <h2 className="text-lg font-semibold mb-2 2xl:text-[1vw]">
                      Additional Comments
                    </h2>
                    <textarea
                      className="w-full h-36 2xl:h-[13vw] border 2xl:border border-cream rounded-xl p-3 2xl:rounded-[0.75vw] 2xl:text-[1vw]"
                      placeholder="Additional Comments"
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex-1 flex gap-2 2xl:gap-[0.5vw] flex-col sm:w-[50%] space-y-6">
                  <div >
                    <h2 className="text-[1rem] font-semibold mb-2 2xl:mb-[0.5vw] 2xl:text-[1vw]">
                      Preferred Resolution
                    </h2>
                    <Dropdown
                      options={["Refund", "Replacement", "Store Credit"]}
                      onSelect={handleSelectStock}
                      placeholder="Refund"
                    />
                  </div>

                  <div className="w-full">
                    <h2 className="text-lg 2xl:text-[1vw] font-semibold mb-2 2xl:mb-[0.5vw]">
                      Upload Image
                    </h2>
                    <label className="relative w-full h-36 2xl:h-[13vw] border-2 border-dashed border-cream rounded-xl flex flex-col items-center justify-center bg-darkGray overflow-hidden">
                      {!productImage && (
                        <>
                          <UploadIcon className="w-6 h-6 2xl:w-8 2xl:h-8 text-mutedBlueGray z-10 " />
                          <span className="text-paleBlue text-sm 2xl:text-[1vw] z-10 2xl:leading-[2vw]">
                            Upload your photo
                          </span>
                          <span className="text-lightRed text-xs 2xl:text-[1vw] z-10">
                            Supported: JPG, PNG, PDF – Max 5MB
                          </span>
                        </>
                      )}

                      <input
                        type="file"
                        accept=".jpg,.png,.pdf"
                        className="hidden"
                        onChange={handleBrowseFiles}
                      />

                      {productImage && (
                        <Image
                          src={productImage}
                          alt="Uploaded"
                          fill
                          className="object-contain z-0"
                        />
                      )}
                    </label>
                  </div>
                </div>
              </div>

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

      {isSubmitted && (
        <div className="p-5 2xl:p-[1.25vw] sm:p-10 bg-cardGray 2xl:rounded-[1vw] 2xl:border rounded-2xl border">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center 2xl:gap-[1vw] gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-7 2xl:gap-[1.75vw]">
              <div className="rounded-full h-14 w-14 flex items-center justify-center mx-auto sm:mx-0">
                <RightCircleIcon
                  fill="#00B207"
                  customSize="2xl:h-24 2xl:w-24"
                />
              </div>
              <div>
                <h2 className="font-semibold text-xl 2xl:text-[1.25vw] text-center sm:text-left">
                  Refund Request Submitted Successfully
                </h2>
                <div className="flex flex-col sm:flex-row gap-2 2xl:gap-[0.5vw] sm:gap-6 items-center sm:items-start mt-2 2xl:mt-[0.5vw]  sm:mt-0">
                  <h2 className="underline text-blue text-lg 2xl:text-[1.125vw]">
                    Status: Pending
                  </h2>
                  <p
                    className="underline text-blue text-lg 2xl:text-[1.5vw] cursor-pointer"
                    onClick={() => handleNavigate()}
                  >
                    View
                  </p>
                </div>
              </div>
            </div>

            <h2 className="font-semibold text-xl text-center sm:text-right 2xl:text-[1.875vw]">
              #RF-394820
            </h2>
          </div>

          <div className="mt-5 2xl:mt-[1.25vw]">
            <p className="text-base sm:text-xl text-center sm:text-left 2xl:text-[1.5vw]">
              Your concern has been registered. Once the vendor confirms the
              payment, your refund will be initiated.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
