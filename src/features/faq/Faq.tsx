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
      <CanWeHelp activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="my-[2rem]">
        <h2 className="text-[1.2rem] font-semibold">{activeTab} FAQs</h2>
        <div className="border-b-2 border-purple-700 w-[3rem]" />
      </div>
      <div className="w-full flex flex-col md:flex-row gap-6">
        <AccountCreationLogin activeTab={activeTab} />
        <ChatSupport />
      </div>
    </div>
  );
}
