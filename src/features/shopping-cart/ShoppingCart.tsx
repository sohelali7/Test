"use client";

import { useState } from "react";
import { HeadingTitle } from "@/components";
import {
  ShoppingCartProduct,
  ProductCouponCart,
  ProductTotalPayment,
} from "./cart-components";
// import { initialProducts, Product } from "@/constants";
import { TCart, useCartStore } from "@/services";

/**
 * ShoppingCart component manages the shopping cart functionality, including:
 * - Displaying cart items
 * - Applying a discount coupon
 * - Calculating subtotal, discount, and total payment
 *
 * @returns JSX.Element representing the shopping cart page.
 */
export function ShoppingCart() {
  const {
    items,
    // updateItemQuantity.
  } = useCartStore();
  // State to manage products in the cart
  const [products, setProducts] = useState<TCart[]>(items);
  // State to store discount percentage
  const [discount, setDiscount] = useState<number>(0);
  const [productId, setproductId] = useState<string | null>(null);

  /**
   * Handles coupon application.
   * If the correct coupon code is entered, it applies a 30% discount.
   */
  const applyCoupon = (enteredCoupon: string): void => {
    if (enteredCoupon === "FRENZY10") {
      setDiscount(0.1);
    } else {
      alert("Invalid Coupon");
      setDiscount(0);
    }
  };

  // Calculate subtotal price
  const subtotal: number = items?.reduce(
    (sum, p) => sum + Number(p.price) * Number(p.productQuantity || 1),
    0
  );

  // Total discount amount on all items
  const discountAmount = items?.reduce((sum, item) => {
    const price = Number(item.price);
    const quantity = item.productQuantity || 1;
    const itemDiscountPercent = Number(item.discount) || 0;
    const itemSubtotal = price * quantity;
    const itemDiscount = (itemSubtotal * itemDiscountPercent) / 100;
    return sum + itemDiscount;
  }, 0);

  // Coupon discount (on discounted subtotal)
  const couponDiscountAmount = (subtotal - discountAmount) * discount;

  // Final total after both discounts
  const total = subtotal - discountAmount - couponDiscountAmount;

  console.log({
    subtotal,
    discountAmount,
    couponDiscountAmount,
    total,
  });
  return (
    <div className="px-4 2xl:px-[1vw] md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] 2xl:py-[0.5vw]">
      {/* Section heading with title and subtitle */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Cart -"
          subtitle="My Shopping Cart"
          products={false}
        />
      </div>

      {/* Main content area */}
      <div className="flex flex-col lg:flex-row gap-4 mt-6 2xl:gap-[1vw] 2xl:mt-[1.5vw]">
        {/* Shopping Cart and Coupon Section */}
        <div className="flex-1">
          <ShoppingCartProduct
            setproductId={setproductId}
            products={products}
            setProducts={setProducts}
          />

          {/* Only passing applyCoupon */}
          <ProductCouponCart applyCoupon={applyCoupon} />
        
        
        </div>
        

        {/* Payment Summary Section */}
        <ProductTotalPayment
          subtotal={subtotal}
          discount={discountAmount}
          total={total}
          productId={productId}
        />
      </div>
    </div>
  );
}
