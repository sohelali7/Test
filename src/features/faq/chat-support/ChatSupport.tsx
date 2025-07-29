import { FiMessageSquare } from "react-icons/fi";

import { Button } from "@/components";
import { useHandleWhatsAppMutation } from "@/services";

/**
 * ChatSupport Component
 *
 * This component renders a chat support section with an icon, a heading,
 * a description, and a button to initiate support chat.
 *
 * Features:
 * - Displays a message icon with a purple theme.
 * - Provides a brief text description about financial management solutions.
 * - Includes a button for users to start a chat.
 *
 * Styling:
 * - Uses Tailwind CSS for styling and responsive design.
 * - Adjusts layout and spacing for better appearance on different screen sizes.
 */
export function ChatSupport() {
  const { handleWhatsAppClick } = useHandleWhatsAppMutation();

  return (
    <div className="w-full md:w-[26rem] h-[24rem]  2xl:w-[40vw] 2xl:h-[28vw] flex justify-center mt-[1.2rem] 2xl:p-[1vw]">
      <div className="w-full 2xl:rounded-[0.5vw]  rounded-lg bg-mediumGray p-4 2xl:px-[2vw] flex flex-col items-center">
        <FiMessageSquare
          className="w-[8rem] h-[8rem] 2xl:w-[8vw] 2xl:h-[8vw] text-customLightPurple py-[2rem] 2xl:py-[2vw]"
          style={{ fill: "customLightPurple" }}
        />
        <h3 className="text-[1.1rem] 2xl:text-[1.5vw] font-semibold text-customLightPurple text-nowrap">
          Do you have more questions?
        </h3>
        <p className="text-[1rem] 2xl:text-[1.3vw] font-semibold text-mutedBlueGray text-center 2xl:mt-[0.5vw] mt-2">
          End-to-end payments and financial management in a single solution.
        </p>
        <div className="mt-[4rem] 2xl:my-[3vw] w-full ">
          <Button
            customeclass=""
            variant="teal"
            title="Chat Support"
            widthClass="w-full"
            onClick={handleWhatsAppClick}
          />
        </div>
      </div>
    </div>
  );
}
