import { Button, InputField } from "@/components";
import {
  TCustomerSaveCardResponseData,
  useCreateSaveCardMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";

interface CardFormProps {
  onSave: (cardData: {
    cardNumber: string;
    nameOnCard: string;
    expiryDate: string;
    cvv: string;
  }) => void;
  onCancel: () => void;
}

export function CardForm({ onSave, onCancel }: CardFormProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const handleSave = () => {
    if (onCreateSaveCard()) {
      onSave({ cardNumber, nameOnCard, expiryDate, cvv });
    }
  };

  /**
   * Handle successful inventory creation.
   *
   * @param {TVendorInventoryResponseData} data - The response data after successful creation.
   */
  const handleCreateSuccess = (data: TCustomerSaveCardResponseData) => {
    
    console.log(data);
  };

  /**
   * Handle inventory creation error.
   *
   * @param {IApiError} error - The error response from the API.
   */
  const handleCreateError = (error: IApiError) => {
    console.error(error);
  };

  // Create inventory mutation
  const { isPending, onCreateSaveCard } = useCreateSaveCardMutation({
    onSuccessCallback: handleCreateSuccess,
    onErrorCallback: handleCreateError,
  });

  return (
    <div className="space-y-4">
      <InputField
        name=""
        label="Credit Card Number"
        type="text"
        placeholder="0000 0000 0000 0000"
        maxLength={19}
        value={cardNumber}
        onChange={(e) => setCardNumber(e.target.value)}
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
          type="text"
          placeholder="mm/yy"
          maxLength={5}
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          customClassName="lg:w-[13rem] xl:w-[2.2rem] 2xl:w-[25vw] mr-5 "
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

      <div className="flex justify-between mt-4 w-">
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
