import { AccountCreationLogin } from "./account-creation-login/AccountCreationLogin";
import { CanWeHelp } from "./can-we-help";
import { ChatSupport } from "./chat-support/ChatSupport";

export function Faq() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <h1 className="text-2xl font-bold text-center mb-6 text-indigo-800">
        Support & FAQs
      </h1>
      <div className="flex flex-col md:flex-row gap-6 w-full">
        {/* Left Side: FAQ Section */}
        <CanWeHelp />
      </div>
      {/* Right Side: More Questions & Support Info */}
      <div className="my-[2rem]">
        <h2 className="text-xl font-semibold">Account Creation and Login</h2>
        <div className="border-b-2 border-purple-700 w-[3rem] " />
      </div>
      <div className="w-full flex flex-col md:flex-row gap-6">
        <AccountCreationLogin />
        <ChatSupport />
      </div>
    </div>
  );
}
