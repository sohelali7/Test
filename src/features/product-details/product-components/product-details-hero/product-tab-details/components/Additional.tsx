import { productAttributes } from "@/constants/additional";
import { tags } from "@/constants/additional";

export function Additional() {
  return (
    <div className=" flex items-start justify-center bg-gray-50 ">
      {/* Container with max width, white background, and shadow */}
      <div className="w-full bg-white">
        <ul className="space-y-3">
          {productAttributes.map((item, index) => (
            <li key={index} className="flex">
              <span className="font-semibold w-32">{item.label}</span>
              <span>{item.value}</span>
            </li>
          ))}
        </ul>

        {/* Tags row */}
        <div className="flex mt-4">
          <span className="font-semibold">Tags:</span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span key={index} className="text-blue-600 underline">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
