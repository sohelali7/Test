import { Button, InputField } from "@/components";
import {
  IPostCustomerSaveCardResponsePayload,
  useCreateSaveCardMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";

interface CardFormProps {
  onCancel: () => void;
  refetchSaveCard: () => void;
}

export function CardForm({ onCancel,refetchSaveCard}: CardFormProps) {
  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const handleSave = () => {
    // Remove spaces from card number
    const formattedCardNumber = cardNumber.replace(/\s+/g, "");

    // Convert expiry date from "YYYY-MM" to "MM/YY"
    const formattedExpiryDate = expiryDate
      ? expiryDate.split("-")[1] + "/" + expiryDate.split("-")[0].slice(-2)
      : "";

    const payload: IPostCustomerSaveCardResponsePayload = {
      cardHolderName: nameOnCard,
      cardNumber: formattedCardNumber,
      expiryDate: formattedExpiryDate,
      cvv: cvv,
      cardType: "paytm",
    };

    onCreateSaveCard(payload);
    onCancel()
    console.log("refetchSaveCard()")


  };

  /**
   * Handle successful inventory creation.
   *
   * @param {TVendorInventoryResponseData} data - The response data after successful creation.
   */
  const handleCreateSuccess = () => {
    refetchSaveCard()
  };

  /**
   * Handle inventory creation error.
   *
   * @param {IApiError} error - The error response from the API.
   */
  const handleCreateError = (error: IApiError) => {
    alert(error);
  };

  // Create inventory mutation
  const { isPending, onCreateSaveCard } = useCreateSaveCardMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });
  const formatCardNumber = (input: string) => {
    return input
      .replace(/\D/g, "") // Remove non-numeric characters
      .replace(/(\d{4})/g, "$1 ") // Add space after every 4 digits
      .trim(); // Remove trailing space
  };
  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatCardNumber(e.target.value);
    console.log(formattedValue);
    setCardNumber(formattedValue);
  };

  return (
    <div className="space-y-4">
      <InputField
        name=""
        label="Credit Card Number"
        type="text"
        placeholder="0000 0000 0000 0000"
        maxLength={19}
        value={cardNumber}
        onChange={handleChange}
      />
      <InputField
        name=""
        label="Name on Card "
        type="text"
        placeholder="Name On Card"
        value={nameOnCard}
        onChange={(e) => setNameOnCard(e.target.value)}
      />
      <div className="flex  ">
        <InputField
          name=""
          label="Expiry Date"
          type="month"
          placeholder="mm/yy"
          maxLength={5}
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          customClassName="lg:w-[13rem] xl:w-[20rem] 2xl:w-[25vw] mr-5 "
        />
        <InputField
          name=""
          label="CVV"
          type="text"
          placeholder="000"
          maxLength={3}
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
          customClassName="xl:w-full"
        />
      </div>

      <div className="flex justify-between mt-4 ">
        <Button
          customeclass=""
          title="Cancel"
          variant="CustomBtn"
          onClick={onCancel}
        />

        <Button
          disabled={isPending}
          customeclass=""
          title="Save"
          variant="teal"
          onClick={handleSave}
        />
      </div>
    </div>
  );
}
