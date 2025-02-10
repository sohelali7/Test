import { ProductDetailsHero, ProductTabDetails, RelatedProduct } from "./product-components";

export function ProductDetails(){
    return (
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        <div>
          <ProductDetailsHero />
          <div>
            <ProductTabDetails />
          </div>
          <div>
            <RelatedProduct />
          </div>
        </div>
      </div>
    );
}