import { Button, InputField } from "@/components";
import {
  ICustomerSaveCardResponseData,
  IPostCustomerSaveCardResponsePayload,
  useCreateSaveCardMutation,
} from "@/services";
import { IApiError } from "@/utils";
import { useState } from "react";
import { toast } from "react-toastify";

interface CardFormProps {
  onCancel: () => void;
  refetchSaveCard: () => void;
}

export function CardForm({ onCancel, refetchSaveCard }: CardFormProps) {
  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  //  Error state
  const [errors, setErrors] = useState({
    cardNumber: "",
    nameOnCard: "",
    expiryDate: "",
    cvv: "",
  });

  const { isPending, onCreateSaveCard } = useCreateSaveCardMutation({
    onSuccessCallback: (data: ICustomerSaveCardResponseData) => {
      toast.success(data.message); //  call toast.success as function
      refetchSaveCard(); //  refetch saved cards
    },
    onErrorCallback: (error: IApiError) => {
      toast.error(error.message);
    },
  });

  //  Card Number Formatting
  const formatCardNumber = (input: string) => {
    return input
      .replace(/\D/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim();
  };

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatCardNumber(e.target.value);
    setCardNumber(formattedValue);
    setErrors((prev) => ({ ...prev, cardNumber: "" }));
  };

  //  Expiry Date Formatting (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); 

    if (value.length > 4) value = value.slice(0, 4); 

    if (value.length >= 3) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    }

    setExpiryDate(value);
    setErrors((prev) => ({ ...prev, expiryDate: "" }));
  };

  const handleSave = () => {
    const newErrors = {
      cardNumber: "",
      nameOnCard: "",
      expiryDate: "",
      cvv: "",
    };
    let isValid = true;

    if (!cardNumber.trim()) {
      newErrors.cardNumber = "Credit card number is required";
      isValid = false;
    }
    if (!nameOnCard.trim()) {
      newErrors.nameOnCard = "Name on card is required";
      isValid = false;
    }
    if (!expiryDate.trim()) {
      newErrors.expiryDate = "Expiry date is required";
      isValid = false;
    }
    if (!cvv.trim()) {
      newErrors.cvv = "CVV is required";
      isValid = false;
    }

    setErrors(newErrors);
    if (!isValid) return;

    const formattedCardNumber = cardNumber.replace(/\s+/g, "");

    const payload: IPostCustomerSaveCardResponsePayload = {
      cardHolderName: nameOnCard,
      cardNumber: formattedCardNumber,
      expiryDate: expiryDate, 
      cvv: cvv,
      cardType: "paytm",
    };

    onCreateSaveCard(payload);
    onCancel();
  };

  return (
    <div className="flex flex-col gap-4 2xl:gap-[1vw]">
      <div>
        <InputField
          name=""
          label="Credit Card Number"
          type="text"
          placeholder="0000 0000 0000 0000"
          maxLength={19}
          value={cardNumber}
          onChange={handleCardChange}
        />
        {errors.cardNumber && (
          <p className="text-red-500 text-sm">{errors.cardNumber}</p>
        )}
      </div>

      <div>
        <InputField
          name=""
          label="Name on Card"
          type="text"
          placeholder="Name On Card"
          value={nameOnCard}
          onChange={(e) => {
            setNameOnCard(e.target.value);
            setErrors((prev) => ({ ...prev, nameOnCard: "" }));
          }}
        />
        {errors.nameOnCard && (
          <p className="text-red-500 text-sm">{errors.nameOnCard}</p>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-4 2xl:gap-[1vw] w-full">
        <div className="w-full">
          <InputField
            name="expiryDate"
            label="Expiry Date"
            type="text"
            placeholder="MM/YY"
            maxLength={5}
            value={expiryDate}
            onChange={handleExpiryChange}
            customClassName="w-full"
          />
          {errors.expiryDate && (
            <p className="text-red-500 text-sm">{errors.expiryDate}</p>
          )}
        </div>

        <div className="w-[40%]">
          <InputField
            name=""
            label="CVV"
            type="text"
            placeholder="000"
            maxLength={3}
            value={cvv}
            onChange={(e) => {
              setCvv(e.target.value);
              setErrors((prev) => ({ ...prev, cvv: "" }));
            }}
            customClassName="w-full"
          />
          {errors.cvv && <p className="text-red-500 text-sm">{errors.cvv}</p>}
        </div>
      </div>

      <div className="flex gap-6 2xl:gap-[1.5vw] items-center justify-center">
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
