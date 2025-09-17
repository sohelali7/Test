"use client";

import { CommonHero } from "@/components";
import {
  ProductDetailsHero,
  ProductTabDetails,
  RelatedProduct,
} from "./product-components";
import { useProductDetailsQuery } from "@/services";
// import { useParams } from "next/navigation";

interface IProductCardProps {
  productId: string;
}
/**
 * ProductDetails Component
 *
 * This component serves as the main container for displaying product details.
 * It includes the product hero section, tabbed product details, and related products.
 *
 * Components Used:
 * - ProductDetailsHero: Displays the main product image, title, and summary.
 * - ProductTabDetails: Provides detailed information through a tabbed interface.
 * - RelatedProduct: Shows related products that users might be interested in.
 *
 * Styling:
 * - Uses responsive padding for different screen sizes.
 */

export function ProductDetails({ productId }: IProductCardProps) {
  const breadcrumbs = [
    { label: "Categories", href: "#" },
    { label: "Chinese Cabbage" },
  ];

  // const { productId } = useParams<{ productId: string }>();
  const id = productId;
  console.log("product Details id ", id);

  const { isError, isLoading, data } = useProductDetailsQuery(id);
  console.log("useProductDetailsQuery product Details id ", data);
  const product = data;

  const hasNoData = !product;

  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);
  return (
    <div>
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        {/* Main Product Hero Section */}
        <div>
          <ProductDetailsHero product={product!} />

          {/* Product Details with Tabs */}
          <div>
            <ProductTabDetails product={product!} />
          </div>

          {/* Related Products Section */}
          <div>
            <RelatedProduct />
          </div>
        </div>
      </div>
    </div>
  );
}
