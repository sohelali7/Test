"use client";
import { useState } from "react";
import { faqs } from "@/constants/account-creation-login";
/**
 * AccountCreationLogin Component
 *
 * This component displays a list of frequently asked questions (FAQs) related to account creation and login.
 * Users can toggle each FAQ to reveal or hide the answer.
 */

export function AccountCreationLogin() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <div className="flex flex-col md:flex-row w-full gap-6">
      {/* Account Creation and Login Section */}
      <div className="flex-1 bg-white ">
        <div>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=" border  mt-5 2xl:mt-[1.7vw] rounded-md"
            >
              <button
                className="w-full text-left p-4 2xl:p-[1vw] font-semibold text-[1rem] 2xl:text-[1.3vw]
                 flex justify-between items-center"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                {faq.question}
                <span>{openFAQ === index ? "−" : "+"}</span>
              </button>
              {openFAQ === index && (
                <p className="p-4 2xl:p-[1vw] text-[1rem] 2xl:text-[1.1vw]  text-priceColor">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
