import { Button } from "@/components";

export function FailedPayment(){
   const orders = [
     {
       id: "1" ,
       message:
         "It seems your payment couldn't be processed. This might be due to insufficient funds, incorrect card details, or a temporary issue with your bank.",
       
     },
   ];

  return (
    <div className="flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-6 text-center max-w-md w-full">
        <div className="flex justify-center mb-4"></div>
        <h2 className="text-[1.3rem] 2xl:text-[1.4vw] 2xl:leading-[2vw] font-bold text-gray-800 2xl:text-nowrap">
          Thank You For Your Order!
        </h2>
        {orders.map((order) => (
          <div key={order.id} className="mt-2">
            <p className="text-gray-600 text-[1.3rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
              Your order <span>{order.message}</span>
            </p>
          </div>
        ))}
       <div className="flex justify-center mt-3">
  <Button
    variant="teal"
    title="Track Order"
    widthClass="w-[50%]"
  />
</div>
      </div>
    </div>
  );
};