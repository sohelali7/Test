"use client";

import { useState } from "react";
import { HeadingTitle } from "@/components";
import { MyShoppingCartProduct } from "./shopping-product-cart";
import { ProductCouponCart } from "./product-coupon-cart";
import { ProductTotalPayment } from "./product-totol-payment";
import { ImageRegistry } from "@/constants";
import { StaticImageData } from "next/image";


interface Product  {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: StaticImageData;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Green Capsicum",
    price: 14,
    quantity: 5,
    image:ImageRegistry.GreenCapsicum,
  },
  {
    id: 2,
    name: "Red Capsicum",
    price: 14,
    quantity: 1,
    image:ImageRegistry.RedCapsicum,
  },
];
export function ShoppingCart() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {
    if (coupon === "FRENZY30") {
      setDiscount(0.3);
    } else {
      alert("Invalid Coupon");
      setDiscount(0);
    }
  };

  const subtotal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const total = subtotal - subtotal * discount;

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section heading with title and subtitle */}
      <div className="flex justify-center items-center ">
        <HeadingTitle
          title="Cart -"
          subtitle="My Shopping Cart"
          products={false}
        />
      </div>
      {/* Main content area */}
      <div className="flex flex-col lg:flex-row gap-4 mt-6">
        <div className="flex-1">
          <MyShoppingCartProduct
            products={products}
            setProducts={setProducts}
          />

          <ProductCouponCart
            coupon={coupon}
            setCoupon={setCoupon}
            applyCoupon={applyCoupon}
          />
        </div>

        <ProductTotalPayment
          subtotal={subtotal}
          discount={discount}
          total={total}
        />
      </div>
    </div>
  );
}
