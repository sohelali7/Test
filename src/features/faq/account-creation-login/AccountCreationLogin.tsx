"use client";
import { useState } from "react";

const faqs: { question: string; answer: string }[] = [
  {
    question: "How do I create an account?",
    answer:
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC.",
  },
  {
    question: "Why am I unable to create an account?",
    answer:
      "Ensure that you have entered a valid email and password. If issues persist, contact support.",
  },
  {
    question: "How do I log in to my account?",
    answer:
      "Go to the login page and enter your credentials. If you forgot your password, use the reset option.",
  },
  {
    question: "What should I do if I forget my password?",
    answer:
      "Use the 'Forgot Password' option on the login page to reset your password.",
  },
  {
    question: "Can I log in using my social media accounts?",
    answer: "Yes, you can use Google, Facebook, or Apple to log in quickly.",
  },
];

export function AccountCreationLogin() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <div className="flex flex-col md:flex-row w-full gap-6">
      {/* Account Creation and Login Section */}
      <div className="flex-1 bg-white ">
        <div>
          {faqs.map((faq, index) => (
            <div key={index} className=" border gap-5 mt-5 rounded-md">
              <button
                className="w-full text-left p-4 font-medium flex justify-between items-center"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                {faq.question}
                <span>{openFAQ === index ? "−" : "+"}</span>
              </button>
              {openFAQ === index && (
                <p className="p-4 text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
