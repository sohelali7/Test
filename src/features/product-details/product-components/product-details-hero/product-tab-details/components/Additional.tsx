import { productAttributes } from "@/constants/additional";
import { tags } from "@/constants/additional";

export function Additional() {
  return (
    <div className=" flex items-start justify-center bg-gray-50 ">
      {/* Container with max width, white background, and shadow */}
      <div className="w-full bg-white">
        <ul className="space-y-3">
          {productAttributes.map((item, index) => (
            <li key={index} className="flex gap-4 ">
              <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
                {item.label}
              </span>
              <span className="text-[1.2rem] 2xl:text-[1.5vw] text-priceColor ">
                {item.value}
              </span>
            </li>
          ))}
        </ul>

        {/* Tags row */}
        <div className="flex mt-4">
          <span className="font-semibold text-[1.2rem] 2xl:text-[1.5vw]">
            Tags:
          </span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span key={index} className="text-priceColor underline">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
