"use client";

import { useState } from "react";
import { HeadingTitle } from "@/components";
import {
  MyShoppingCartProduct,
  ProductCouponCart,
  ProductTotalPayment,
} from "./cart-components";
import { initialProducts, Product } from "@/constants";

/**
 * ShoppingCart component manages the shopping cart functionality, including:
 * - Displaying cart items
 * - Applying a discount coupon
 * - Calculating subtotal, discount, and total payment
 *
 * @returns JSX.Element representing the shopping cart page.
 */
export function ShoppingCart(): JSX.Element {
  // State to manage products in the cart
  const [products, setProducts] = useState<Product[]>(initialProducts);
  // State to store entered coupon code
  const [coupon, setCoupon] = useState<string>("");
  // State to store discount percentage
  const [discount, setDiscount] = useState<number>(0);

  /**
   * Handles coupon application.
   * If the correct coupon code is entered, it applies a 30% discount.
   */
  const applyCoupon = (): void => {
    if (coupon === "FRENZY30") {
      setDiscount(0.3);
    } else {
      alert("Invalid Coupon");
      setDiscount(0);
    }
  };

  // Calculate subtotal price
  const subtotal: number = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  // Calculate total price after discount
  const total: number = subtotal - subtotal * discount;

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section heading with title and subtitle */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Cart -"
          subtitle="My Shopping Cart"
          products={false}
        />
      </div>

      {/* Main content area */}
      <div className="flex flex-col lg:flex-row gap-4 mt-6">
        {/* Shopping Cart and Coupon Section */}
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

        {/* Payment Summary Section */}
        <ProductTotalPayment
          subtotal={subtotal}
          discount={discount}
          total={total}
        />
      </div>
    </div>
  );
}
