import { Button } from "@/components";
import {
  IUpdateOrderDeliveryStatusResponseData,
  useUpdateOrderDeliveryStatusMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";
import { toast } from "react-toastify";
// import { BiCheck } from "react-icons/bi";
import { BoxModel, ProcessModelIcon, TruckIModelcon } from "@/features/icons";

interface DropdownModalContentProps {
  orderId: string;
  status: "PENDING" | "PROCESSING" | "ON_THE_WAY" | "COMPLETED" | "CANCELLED";
  onCancel: () => void;
  onSuccess?: () => void;
}

export function DropdownModalContent({
  orderId,
  status,
  onCancel,
  onSuccess,
}: DropdownModalContentProps) {
  console.log("DropdownModalContent", orderId);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { isPending, onUpdateOrderDeliveryStatus } =
    useUpdateOrderDeliveryStatusMutation({
      onSuccessCallback: (data: IUpdateOrderDeliveryStatusResponseData) => {
        toast.success(data.message);
        setIsSubmitting(false);
        onSuccess?.();
        onCancel();
      },
      onErrorCallback: (error: IApiError) => {
        toast.error(error.message);
        setIsSubmitting(false);
      },
    });

  const getModalContent = () => {
    switch (status) {
      case "PENDING":
        return {
          icon: (
            <ProcessModelIcon customSize="text-2xl text-purple-600 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          ),
          title: "Start Processing This Order?",
          description:
            "You're about to move this order from 'Confirmed' to 'Processing'. Have you started preparing the items?",
          nextStatus: "PROCESSING",
          buttonLabel: "Yes, Start Now",
        };
      case "PROCESSING":
        return {
          icon: (
            <BoxModel customSize="text-2xl text-purple-600 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          ),

          title: "Start Delivery?",
          description:
            "You're about to move this order from 'Processing' to 'On The Way'. Is the order handed to delivery?",
          nextStatus: "ON_THE_WAY",
          buttonLabel: "Yes, Start Delivery",
        };
      case "ON_THE_WAY":
        return {
          icon: (
            <TruckIModelcon customSize="text-2xl text-purple-600 w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          ),

          title: "Confirm Order Delivery?",
          description:
            "You're about to mark this order as 'Completed'. Has the customer received it?",
          nextStatus: "COMPLETED",
          buttonLabel: "Yes, Delivered",
        };
      case "COMPLETED":
        return {
          title: "Order Already Delivered",
          description: "This order is already marked as completed.",
          nextStatus: "COMPLETED",
          buttonLabel: "OK",
        };
      default:
        return null;
    }
  };

  const modalContent = getModalContent();

  const handleConfirm = () => {
    if (!modalContent) return;
    setIsSubmitting(true);
    onUpdateOrderDeliveryStatus({
      id: orderId,
      payload: {
        status: modalContent.nextStatus as
          | "PENDING"
          | "PROCESSING"
          | "ON_THE_WAY"
          | "COMPLETED",
      },
    });
  };

  if (!modalContent) return null;

  return (
    <div className="text-center space-y-6 h-full w-full">
      <div className="flex flex-col items-center space-y-3 2xl:space-y-8">
        <div className="w-12 h-12 2xl:w-[3vw] 2xl:h-[3vw] border border-gray-500 bg-gray-200 rounded-full flex items-center justify-center">
          {modalContent.icon}
        </div>
        <h2 className="font-semibold text-2xl 2xl:text-[1.3vw]">
          {modalContent.title}
        </h2>
        <p className="text-lg 2xl:text-[1.2vw] text-gray-600 2xl:leading-[1.5vw]">
          {modalContent.description}
        </p>
      </div>

      <div className="flex justify-center gap-4">
        <Button
          title={modalContent.buttonLabel}
          onClick={handleConfirm}
          customeclass={`${
            modalContent.nextStatus === "PROCESSING"
              ? "bg-[#5E496B]"
              : modalContent.nextStatus === "ON_THE_WAY"
              ? "bg-[#9E59C9]"
              : modalContent.nextStatus === "COMPLETED"
              ? "bg-[#0ED138]"
              : "bg-purple-600"
          } hover:opacity-90 text-white px-5 py-2`}
          disabled={isPending || isSubmitting}
        />
        <Button
          title="No"
          variant="btnbackgroundpurple"
          onClick={onCancel}
          customeclass="border border-purple-500 text-purple-600 px-5 py-2"
        />
      </div>
    </div>
  );
}
