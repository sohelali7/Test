import { productAttributes } from "@/constants/additional";
// import { tags } from "@/constants/additional";
import { IProductDetails } from "@/services";

interface IProductCardProps {
  product: IProductDetails;
}
export function Additional({ product }: IProductCardProps) {
  console.log("oooo-->>>",product)
  return (
    <div className=" flex items-start justify-center bg-gray-50 ">
      {/* Container with max width, white background, and shadow */}
      <div className="w-full bg-white">
        <ul className="space-y-3">
          <li className="flex gap-4">
            <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
              Weight
            </span>
            <span className="text-[1.2rem] 2xl:text-[1.5vw] text-priceColor">
              {product?.weight}
            </span>
          </li>

          <li className="flex gap-4">
            <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
              Color
            </span>
            <span className="text-[1.2rem] 2xl:text-[1.5vw] text-priceColor">
              {product?.color}
            </span>
          </li>

          <li className="flex gap-4">
            <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
              Type
            </span>
            <span className="text-[1.2rem] 2xl:text-[1.5vw] text-priceColor">
              {product?.type}
            </span>
          </li>

          <li className="flex gap-4">
            <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
              Category
            </span>
            <span className="text-[1.2rem] 2xl:text-[1.5vw] text-priceColor">
              {productAttributes[2]?.value}
            </span>
          </li>
          <li className="flex gap-4">
            <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
              Stock Status
            </span>
            <span className="text-[1.2rem] 2xl:text-[1.5vw] text-priceColor">
              {productAttributes[2]?.value}
            </span>
          </li>
        </ul>

        {/* Tags row */}
        <div className="flex mt-4">
          <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
            Tags:
          </span>
          <div className="flex flex-wrap gap-2">
            <span className="text-priceColor underline">
              {product.popularTags}
            </span>
       
          </div>
        </div>
      </div>
    </div>
  );
}
