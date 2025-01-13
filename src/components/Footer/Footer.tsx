'use client'

import { useRouter } from "next/navigation";
import { BiPlay } from "react-icons/bi";

const footerData = [
  {
    title: "Categories",
    items: [
      { text: "Handmade Carpets", path: "carpet-vintage" },
      { text: "Vintage Carpets", path: "carpet-vintage" },
    ],
  },
  {
    title: "About us",
    items: [
      { text: "About Us", path: "about" },
      { text: "Contact Us", path: "support-contact" },
      { text: "Return Policy", path: "privacy-policy" },
      { text: "Privacy Policy", path: "privacy-policy" },
      { text: "Terms & Conditions", path: "terms-condition" },
      { text: "Warranty Disclaimer", path: "terms-condition" },
    ],
  },
  {
    title: "Support",
    items: [
      { text: "Help", path: "support-contact" },
      { text: "Contact Us", path: "support-contact" },
      { text: "Call Us", path: "support-contact" },
      { text: "Terms", path: "terms-condition" },
    ],
  },
  {
    title: "Get Social",
    items: [
      { text: "Facebook", path: "support-contact" },
      { text: "Twitter", path: "support-contact" },
      { text: "YouTube", path: "support-contact" },
      { text: "Instagram", path: "support-contact" },
    ],
  },
];

interface IFooterCategories {
  text: string;
  path: string;
}

export function Footer() {
  const router = useRouter()
  const handleSelectCategory = (value: IFooterCategories) => {
    router.push(value.path)
  };
  return (
    <footer className="bg-[#222222] text-white py-8 px-4 md:px-10 xl:px-[6vw]">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {/* Map through footerData to render sections */}
        {footerData?.map((section, index) => (
          <div key={index}>
            <h3 className="font-semibold text-lg mb-2">{section.title}</h3>
            <div className="w-[3rem] 2xl:w-[3vw] h-[2px] bg-white mb-4"></div>
            <ul className="space-y-2 text-sm">
              {section?.items?.map((item, idx) => (
                <li
                  key={idx}
                  onClick={()=>handleSelectCategory(item)}
                  className="flex items-center gap- cursor-pointer"
                >
                  <BiPlay size={24} />
                  {item?.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="font-semibold text-lg mb-2">Sign Up for Newsletter</h3>
          <div className="w-[3rem] 2xl:w-[3vw] h-[2px] bg-white mb-4"></div>
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-2 text-black rounded focus:outline-none"
            />
            <button
              type="submit"
              className="w-full bg-golden text-black py-2 rounded hover:bg-goldenlite"
            >
              Subscribe
            </button>
          </form>
          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-4">Payment Method</h3>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-gray-300 rounded"></div>
              <div className="w-8 h-8 bg-gray-300 rounded"></div>
              <div className="w-8 h-8 bg-gray-300 rounded"></div>
              <div className="w-8 h-8 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
