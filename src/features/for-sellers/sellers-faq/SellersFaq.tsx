"use client";
import { useState } from "react";

import { HeadingTitle } from "@/components";
import { SellerFaqs } from "@/constants";

export function SellersFaq() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-[5vw]">
      <HeadingTitle
        title="FAQ -"
        subtitle="Frequently Asked Questions"
        products={false}
      />

      <div className="flex justify-center">
        <div className="lg:w-[80%] w-full">
          {SellerFaqs.map((faq, index) => (
            <div key={index} className="border mt-5 2xl:mt-[1.7vw] rounded-md">
              <button
                className="w-full text-left p-4 font-semibold text-[1.2rem] 2xl:text-[1.3vw] flex justify-between items-center"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                {faq.question}
                <span>{openFAQ === index ? "−" : "+"}</span>
              </button>
              {openFAQ === index && (
                <p className="p-4 text-[1rem] 2xl:text-[1.1vw] text-gray-600">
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
