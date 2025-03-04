import { Button } from "@/components";
import { PaymentIcon } from "@/features/icons";

export function OrderPayment() {
  const orders = [
    {
      id: "#12345",
      message: "Your order has been placed successfully!",
      deliveryTime: " your order estimated delivery time is 24 hrs",
    },
  ];

  return (
    <div className="flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-6 text-center w-full">
        <div className="flex justify-center items-center mb-4">
          <PaymentIcon customSize="text-2xl mb-1 w-[5rem] h-[5rem] 2xl:w-[6vw] 2xl:h-[5vw]" />
        </div>
        <h2 className="text-[1.3rem] 2xl:text-[1.4vw] 2xl:leading-[2vw] font-bold text-gray-800 2xl:text-nowrap ">
          Thank You For Your Order!
        </h2>
        {orders.map((order) => (
          <div key={order.id} className="mt-2">
            <p className="text-gray-600 md:text-nowrap text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]">
              Your order{" "}
              <span className="text-[#af5ad1] font-medium">{order.id}</span>
              {order.message}
            </p>
            <p className="text-gray-500 text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw] 2xl:text-nowrap ">
              {order.deliveryTime}
            </p>
          </div>
        ))}
        <Button customeclass=""
          variant="teal"
          title="Track Order"
          widthClass="w-[50%] mx-auto flex justify-center mt-3"
          //   className="2xl:w-10 2xl:h-10 2xl:mb-16 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
        />
      </div>
    </div>
  );
}
