import { FiMessageSquare } from "react-icons/fi";
import { Button } from "@/components";

export function ChatSupport() {
  return (
    <div className="w-full md:w-[26rem] h-[26rem] flex justify-center mt-[1.2rem]">
      <div className="w-full  bg-purple-100 p-4 flex flex-col items-center">
        <FiMessageSquare
          className="w-[8rem] h-[8rem] 2xl:w-[5vw] 2xl:h-[5vw] text-purple-700 py-[2rem] 2xl:py-[2vw]"
          style={{ fill: "#6b46c1" }}
        />
        <h3 className="text-lg font-semibold text-purple-800 text-nowrap">
          Do you have more questions?
        </h3>
        <p className="text-sm text-gray-700 text-center mt-2">
          End-to-end payments and financial management in a single solution.
        </p>
        <div className=" mt-[7rem] w-full ">
          <Button variant="teal" title="Chat Support" widthClass="w-full" />
        </div>
      </div>
    </div>
  );
}
