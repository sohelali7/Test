import { HeadingTitle } from "@/components";
import { termsData } from "@/constants/terms-condition";

// Component to render the Terms and Conditions page
export function TermCondition() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Centered heading title for the page */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Legal -"
          subtitle="Term & Condition"
          products={false}
        />
      </div>

      {/* Effective Date Information */}
      <p className="mb-4 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem]">
        Effective Date: [Insert Date]
      </p>

      {/* Introduction Paragraph */}
      <p className="mb-6 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem] text-wrap">
        Welcome to Asrae Marketplace. By using our platform, you agree to comply
        with and be bound by the following terms and conditions. Please review
        them carefully.
      </p>

      {/* Mapping through termsData to display sections */}
      <div className="space-y-6">
        {termsData?.map((section) => (
          <div key={section?.id} className="p-4 bg-gray-100">
            {/* Section Title */}
            <h2 className="text-[1.6rem] 2xl:text-[1.8vw] 2xl:leading-[2vw] font-bold mb-2 text-wrap">
              {section?.id}. {section?.title}
            </h2>
            {/* Section Content */}
            <p className="text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] text-wrap">
              {section?.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
