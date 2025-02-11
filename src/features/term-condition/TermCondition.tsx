import { HeadingTitle } from "@/components";

const termsData = [
  {
    id: 1,
    title: "Acceptance of Terms",
    content:
      "By accessing or using the Asrae Marketplace, you agree to be legally bound by these terms and conditions, our privacy policy, and any additional policies referenced herein. If you do not agree, please do not use the platform.",
  },
  {
    id: 2,
    title: "Platform Services",
    content:
      "Asrae Marketplace is a platform that connects buyers and sellers. We do not own, sell, or control any items listed on the platform. All transactions are conducted directly between buyers and sellers.",
  },
  {
    id: 3,
    title: "User Accounts",
    content: (
      <ul className="list-disc pl-6">
        <li>Users must create an account to buy or sell on the platform.</li>
        <li>
          You are responsible for maintaining the confidentiality of your
          account credentials.
        </li>
        <li>
          You agree to provide accurate and up-to-date information during
          registration.
        </li>
      </ul>
    ),
  },
  {
    id: 4,
    title: "Prohibited Activities",
    content: (
      <ul className="list-disc pl-6">
        <li>Listing or selling illegal, counterfeit, or prohibited items.</li>
        <li>Engaging in fraudulent activities.</li>
        <li>Violating intellectual property rights or applicable laws.</li>
      </ul>
    ),
  },
  {
    id: 5,
    title: "Fees and Payments",
    content: (
      <ul className="list-disc pl-6">
        <li>
          Sellers may be charged fees for listing or selling items on the
          platform.
        </li>
        <li>
          Buyers and sellers are responsible for any taxes applicable to their
          transactions.
        </li>
        <li>
          {" "}
          All payments must be made through the approved payment gateways
          provided on the platform.
        </li>
      </ul>
    ),
  },
  {
    id: 6,
    title: "Disputes and Resolutions",
    content: (
      <ul className="list-disc pl-6">
        <li>
          Asrae Marketplace is not a party to transactions and will not be
          liable for disputes between buyers and sellers.
        </li>
        <li>Users are encouraged to resolve disputes amicably.</li>
        <li>
          {" "}
          The platform may mediate disputes at its discretion but is not
          obligated to do so.
        </li>
      </ul>
    ),
  },
  {
    id: 7,
    title: "Limitation of Liability",
    content: (
      <ul className="list-disc pl-6">
        <li>
          Asrae Marketplace is not liable for any damages, losses, or claims
          arising from transactions on the platform.
        </li>
        <li>
          {" "}
          Users agree to indemnify and hold Asrae Marketplace harmless from any
          claims arising from their use of the platform.
        </li>
      </ul>
    ),
  },
  {
    id: 8,
    title: " Termination",
    content:
      "Asrae Marketplace reserves the right to suspend or terminate user accounts for violations of these terms or for any other reason deemed necessary.",
  },
  {
    id: 9,
    title: "Amendments",
    content:
      "We reserve the right to modify these terms at any time. Users will be notified of significant changes via email or a notice on the platform.",
  },
  {
    id: 10,
    title: "Governing Law",
    content:
      "These terms are governed by the laws of [Insert Jurisdiction]. Any disputes will be resolved in the courts of [Insert Jurisdiction].",
  },
  {
    id: 11,
    title: "Questions or Concerns",
    content: `For questions or concerns regarding these terms, please contact us at:
  Email: [Insert Email Address]
  Phone: [Insert Phone Number]
  Address: [Insert Physical Address]`,
  },
];

export function TermCondition() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Legal -"
          subtitle="Term & Condition"
          products={false}
        />
      </div>

      <p className="mb-4 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem]">
        Effective Date: [Insert Date]
      </p>
      <p className="mb-6 text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] ml-[1rem] text-wrap">
        Welcome to Asrae Marketplace. By using our platform, you agree to comply
        with and be bound by the following terms and conditions. Please review
        them carefully.
      </p>
      <div className="space-y-6">
        {termsData?.map((section) => (
          <div key={section?.id} className=" p-4 bg-gray-100">
            <h2 className="text-[1.6rem] 2xl:text-[1.8vw] 2xl:leading-[2vw] font-bold mb-2 text-wrap">
              {section?.id}. {section?.title}
            </h2>
            <p className="text-[1.3rem] 2xl:text-[1.3vw] 2xl:leading-[2vw] text-wrap">
              {section?.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
