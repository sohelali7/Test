"use client";
import { useState } from "react";
import { CanWeHelp } from "./can-we-help";
import { AccountCreationLogin } from "./account-creation-login/AccountCreationLogin";
import { ChatSupport } from "./chat-support/ChatSupport";
import { Faqs } from "@/constants/account-creation-login";

export function Faq() {
  const [activeTab, setActiveTab] = useState<keyof typeof Faqs>("Account");

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex flex-col md:flex-row gap-6 2xl:gap-[1.5vw] w-full">
        <CanWeHelp activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <div className="pt-4 2xl:pt-[1vw]">
        <h2 className="text-[2rem] 2xl:text-[2vw] font-semibold ">
          {activeTab} FAQs
        </h2>
        <div className="border-b-2 border-purple-700 w-[3rem]" />
      </div>
      <div className="w-full flex flex-col md:flex-row gap-6">
        <AccountCreationLogin activeTab={activeTab} />
        <ChatSupport />
      </div>
    </div>
  );
}
