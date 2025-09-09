// import { HeadingTitle } from "@/components";

import { HeadingTitle } from "@/components";
import { privacyData } from "@/constants";

export function PrivacyPolicy() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Centered heading title */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Legal "
          subtitle="Privacy Policy"
          products={false}
        />
      </div>

      {/* Effective and Last Updated dates */}
      {/* <p className="mb-4 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem]">
        Effective Date: [Insert Date]
      </p>
      <p className="mb-4 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem]">
        Last Updated: [Insert Date]
      </p> */}

      {/* Privacy Policy introduction */}
      <p className="mb-6 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem] text-wrap">
        At Asrae Marketplace, your privacy is our priority. This Privacy Policy
        explains how we collect, use, disclose, and safeguard your information
        when you use our platform. By accessing or using Asrae Marketplace, you
        consent to the practices described in this policy.
      </p>

      {/* Privacy policy sections */}
      {privacyData.map((section) => (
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
