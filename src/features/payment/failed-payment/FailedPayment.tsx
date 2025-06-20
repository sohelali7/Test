import { Button } from "@/components";
import { FailedPaymentIcon } from "@/features/icons";

export function FailedPayment(){
   const orders = [
     {
       id: "1" ,
       message:
         "It seems your payment couldn't be processed. This might be due to insufficient funds, incorrect card details, or a temporary issue with your bank.",
       
     },
   ];

  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] mt-5">

    <div className="flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-6 text-center max-w-md w-full">
        <div className="flex justify-center mb-4">
          <FailedPaymentIcon customSize="text-2xl mb-1 w-[6rem] h-[6rem] 2xl:w-[7vw] 2xl:h-[6vw]" />
        </div>
        <h2 className="text-[1.2rem] 2xl:text-[1.4vw] 2xl:leading-[2vw] font-bold text-gray-800 2xl:text-nowrap">
          Thank You For Your Order!
        </h2>
        {orders.map((order) => (
          <div key={order.id} className="mt-2">
            <p className="text-gray-600 text-[1.2rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
              Your order <span>{order.message}</span>
            </p>
          </div>
        ))}
        <div className="flex justify-center mt-3">
          <Button customeclass="" variant="teal" title="Retry Payment" widthClass="w-[50%]" />
        </div>
      </div>
    </div>
    </div>
  );
};