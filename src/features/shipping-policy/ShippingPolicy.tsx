// import { HeadingTitle } from "@/components";

import { HeadingTitle } from "@/components";
import { shippingData } from "@/constants";

export function ShippingPolicy() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Centered heading title */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Legal -"
          subtitle="Shipping Policy"
          products={false}
        />
      </div>

      {/* Shipping Policy introduction */}
      <p className="mb-6 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem] text-wrap">
        At Asrae Marketplace, we are committed to ensuring your orders are
        delivered promptly and securely. This Shipping Policy outlines the terms
        and timelines for order processing, delivery, and support within the UAE.
      </p>

      {/* Shipping policy sections */}
      {shippingData.map((section) => (
        <div key={section?.id} className="p-4 bg-gray-100">
          {/* Section Title */}
          <h2 className="text-[1.6rem] 2xl:text-[1.8vw] 2xl:leading-[2vw] font-bold mb-2 text-wrap">
            {section?.id}. {section?.title}
          </h2>

          {/* Section Categories */}
          {section.categories.map((category, catIndex) => (
            <div key={catIndex} className="mb-4">
              {/* Category Heading */}
              {category.heading && (
                <h3 className="text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-medium mb-2">
                  {category.heading}
                </h3>
              )}

              {/* Category Items List */}
              <ul className="list-disc list-inside text-gray-700">
                {category.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="mb-2 text-[1rem] 2xl:text-[1vw] 2xl:leading-[2vw]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
