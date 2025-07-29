"use client";
import { useState } from "react";
import { Faqs } from "@/constants/account-creation-login";
import { FiPlus, FiMinus } from "react-icons/fi";

interface IAccountCreationLoginProps {
  activeTab: keyof typeof Faqs;
}

export function AccountCreationLogin({
  activeTab,
}: IAccountCreationLoginProps) {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const faqs = Faqs[activeTab] || [];

  return (
    <div className="flex flex-col md:flex-row w-full gap-6">
      <div className="flex-1 bg-white">
        {faqs.length === 0 ? (
          <p className="text-gray-600 mt-5">
            No FAQs available for {activeTab}.
          </p>
        ) : (
          faqs.map((faq, index) => (
            <div key={index} className="border mt-5 rounded-md">
              <button
                className="w-full text-left p-4 2xl:p-[1vw] font-semibold text-[1rem] 2xl:text-[1.3vw]
                 flex justify-between items-center"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                {faq.question}
                <span className="w-[1.5rem] h-[1.5rem]">
                  {openFAQ === index ? (
                    <FiMinus className="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] text-gray-400 font-bold " />
                  ) : (
                    <FiPlus className="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw] text-gray-400 font-bold" />
                  )}
                </span>
              </button>
              {openFAQ === index && (
                <p className="p-4 2xl:p-[1vw] text-[1rem] 2xl:text-[1.1vw]  text-priceColor">
                  {faq.answer}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
