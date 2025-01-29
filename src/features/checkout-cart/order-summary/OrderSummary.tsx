"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { ImageRegistry } from "@/constants";
import Image from "next/image";

const products = [
  { id: 1, name: "Green Capsicum", quantity: 5, price: 70.0, image:ImageRegistry.GreenChilli },
  { id: 2, name: "Red Capsicum", quantity: 1, price: 14.0, image:ImageRegistry.RedChilli },
];

const paymentMethods = ["COD", "Paypal", "Amazon Pay"];
export function OrderSummary() {
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const subtotal = products.reduce((acc, product) => acc + product.price, 0);

  return (
    <div className="p-4 rounded-lg border border-gray-300">
      <h2 className="text-lg font-semibold ">Order Summary</h2>
      <div className="space-y-2">
        {/* Product List */}
        {products.map((product) => (
          <div key={product.id} className="flex justify-between">
            <span>
              <Image
                src={product.image}
                alt="Example Image"
                width={100} // Small width
                height={100} // Small height
                className="object-cover"
              />
            </span>
            <span className="flex justify-center items-center mr-[5.25rem]">
              {product.name} x{product.quantity}
            </span>
            <span className="flex justify-center items-center font-semibold">
              ${product.price.toFixed(2)}
            </span>
          </div>
        ))}
        <hr />
        <div className="flex justify-between">
          <span className="font-semibold">Subtotal:</span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping:</span>
          <span className="font-semibold">Free</span>
        </div>
        <div className="flex justify-between font-semibold">
          <span className="font-bold">Total:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Payment Method */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
        <div className="py-[1vw]">
          {paymentMethods.map((method) => (
            <div key={method} className="flex flex-row items-center space-x-2">
              <InputField
                type="radio"
                name="payment"
                value={method}
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
                className="w-4 h-4 accent-green-400 "
              />
              <span className="mb-[1.3rem]">{method}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        variant="teal"
        title="Check Out"
        widthClass="w-[100%]"
        leftIcon={
          <RiShoppingBag3Fill
            // customMargin={2}
            width={20}
            height={20}
            fill="#ffff"
          />
        }
      />
    </div>
  );
}
