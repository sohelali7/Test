"use client";

import { useState } from "react";
import { HeadingTitle } from "@/components";
import {
  ShoppingCartProduct,
  ProductCouponCart,
  ProductTotalPayment,
} from "./cart-components";
// import { initialProducts, Product } from "@/constants";
import { useAllCartListQuery } from "@/services";

/**
 * ShoppingCart component manages the shopping cart functionality, including:
 * - Displaying cart items
 * - Applying a discount coupon
 * - Calculating subtotal, discount, and total payment
 *
 * @returns JSX.Element representing the shopping cart page.
 */
export function ShoppingCart() {
  // const {
  //   items,

  //   // updateItemQuantity.
  // } = useCartStore();
  // State to manage products in the cart
  // const [products, setProducts] = useState<TCart[]>([]);
  // State to store discount percentage
  const [discount, setDiscount] = useState<number>(0);



  const { isError, isLoading, data,cartRefetch } = useAllCartListQuery();
  const hasNoData = !data ;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading offers...</div>;
  }
  

  /**
   * Handles coupon application.
   * If the correct coupon code is entered, it applies a 30% discount.
   */
  const applyCoupon = (enteredCoupon: string): void => {
    if (enteredCoupon === "FRENZY30") {
      setDiscount(0.3);
    } else {
      alert("Invalid Coupon");
      setDiscount(0);
    }
  };

  // Calculate subtotal price
  const subtotal: number = data.cart.reduce(
    (sum, p) => sum + p.price * (p.quantity || 1),
    0
  );
  const productData = data.cart || [];
  // Calculate total price after discount
  const total: number = subtotal - subtotal * discount;
  console.log("yyyyyy", data.cart);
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
          <ShoppingCartProduct
            products={productData}
            refetchAllCart={cartRefetch}
          />

          {/* ✅ Only passing applyCoupon */}
          <ProductCouponCart applyCoupon={applyCoupon} />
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
