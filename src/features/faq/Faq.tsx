import { AccountCreationLogin } from "./account-creation-login/AccountCreationLogin";
import { CanWeHelp } from "./can-we-help";
import { ChatSupport } from "./chat-support/ChatSupport";

export function Faq() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex flex-col md:flex-row gap-6 2xl:gap-[1.5vw] w-full">
        {/* Left Side: FAQ Section */}
        <CanWeHelp />
      </div>
      {/* Right Side: More Questions & Support Info */}
      <div className="pt-4 2xl:pt-[1vw]">
        <h2 className="text-[2rem] 2xl:text-[2vw] font-semibold ">
          Account Creation and Login
        </h2>
        <div className="border-b-2 2xl:border-b-[0.2vw] border-customLightPurple w-[3rem] 2xl:w-[3w] " />
      </div>
      <div className="w-full flex flex-col md:flex-row gap-6 2xl:gap-[4vw]">
        <AccountCreationLogin />
        <ChatSupport />
      </div>
    </div>
  );
}
