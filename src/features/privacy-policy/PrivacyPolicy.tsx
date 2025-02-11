// import { HeadingTitle } from "@/components";

import { HeadingTitle } from "@/components";

const privacyData = [
  {
    id: 1,
    title: " Information We Collect",
    categories: [
      {
        heading: "a. Information You Provide",
        items: [
          "Account Information: Name, email address, phone number, physical address, payment information, and other details provided during registration.",
          "Transaction Data: Details of purchases, sales, and communications with other users on the platform.",
          "Customer Support: Information you provide when contacting us for assistance.",
        ],
      },
      {
        heading: "b. Automatically Collected Information",
        items: [
          "Device Information: IP address, browser type, operating system, and device identifiers.",
          "Usage Data: Pages visited, time spent on the site, and interactions with features.",
          "Cookies and Tracking Technologies: Data collected to improve your user experience.",
        ],
      },
      {
        heading: "c. Information from Third Parties",
        items: [
          "Payment processors, social media integrations, or verification services may share data with us.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "How We Use Your Information",
    categories: [
      {
        heading: "We use the information we collect to:",
        items: [
          "Facilitate transactions and manage user accounts.",
          "Provide customer support and improve our services.",
          "Send important notices, updates, and promotional content.",
          "Protect against fraud, unauthorized access, or illegal activities.",
          "Comply with legal obligations.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "How We Share Your Information",
    categories: [
      {
        heading: "We may share your information with:",
        items: [
          "Service Providers: Payment processors, hosting services, and customer support tools.",
          "Other Users: Limited details to facilitate transactions (e.g., name and shipping address for buyers and sellers).",
          "Legal and Regulatory Authorities: When required by law or to protect our rights.",
          "Business Transfers: In the event of a merger, sale, or transfer of assets.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Data Security",
    categories: [
      {
        heading: "",
        items: [
          "We implement reasonable technical, administrative, and physical safeguards to protect your information. However, no method of transmission over the internet or storage is completely secure.",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Your Rights and Choices",
    categories: [
      {
        heading: "",
        items: [
          "Access and Update: You can view and update your personal information through your account settings.",
          "Opt-Out: You can opt out of marketing communications by following the instructions in the emails or contacting us directly.",
          "Data Deletion: Request the deletion of your account and associated data by contacting us.",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Cookies and Tracking Technologies",
    categories: [
      {
        heading: "We use cookies to:",
        items: [
          "Enhance your browsing experience.",
          "Analyze platform usage.",
          "Provide personalized content and advertisements.",
          "You can control cookies through your browser settings.",
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Children’s Privacy",
    categories: [
      {
        heading: "",
        items: [
          "Asrae Marketplace is not intended for individuals under the age of 18. We do not knowingly collect information from minors. If we become aware of such data, we will take steps to delete it.",
        ],
      },
    ],
  },
  {
    id: 8,
    title: "International Users Privacy",
    categories: [
      {
        heading: "",
        items: [
          "If you access Asrae Marketplace from outside [Insert Jurisdiction], your data may be transferred to, stored, or processed in a jurisdiction with different privacy laws.",
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Changes to This Policy",
    categories: [
      {
        heading: "",
        items: [
          "We may update this Privacy Policy periodically. We will notify users of significant changes through email or platform notices.",
        ],
      },
    ],
  },
  {
    id: 10,
    title: "Contact Us",
    categories: [
      {
        heading:
          "If you have questions or concerns about this privacy policy, please contact us: ",
        items: [
          "Email: [Insert Email Address]",
          "Phone: [Insert Phone Number]",
          "Address: [Insert Physical Address]",
        ],
      },
    ],
  },
];

export function PrivacyPolicy() {
   return (
     <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
       <div className="flex justify-center items-center">
         <HeadingTitle
           title="Legal -"
           subtitle="Privacy Policy"
           products={false}
         />
       </div>
       <p className="mb-4 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem]">
         Effective Date: [Insert Date]
       </p>
       <p className="mb-4 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem]">
         Last Updated: [Insert Date]
       </p>
       <p className="mb-6 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem] text-wrap">
         At Asrae Marketplace, your privacy is our priority. This Privacy Policy
         explains how we collect, use, disclose, and safeguard your information
         when you use our platform. By accessing or using Asrae Marketplace, you
         consent to the practices described in this policy.
       </p>
       {privacyData.map((section) => (
         <div key={section?.id} className=" p-4 bg-gray-100">
           <h2 className="text-[1.6rem] 2xl:text-[1.8vw] 2xl:leading-[2vw] font-bold mb-2 text-wrap">
             {section?.id}. {section?.title}
           </h2>
           {section.categories.map((category, catIndex) => (
             <div key={catIndex} className="mb-4">
               {category.heading && (
                 <h3 className="text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] font-medium mb-2">
                   {category.heading}
                 </h3>
               )}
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
};
