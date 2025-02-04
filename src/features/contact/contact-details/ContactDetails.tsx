import { FaEnvelope, FaPhone, FaFax } from "react-icons/fa";

export function ContactDetails() {
  return (
    <div className="bg-white  rounded-lg ">
      <div className="my-[2rem]">
        <h2 className="text-[1rem] 2xl:text-[1.3vw] font-semibold mb-4">
          Contact Detail
        </h2>
        <div className="border-b-2 border-purple-700 w-[3rem] " />
      </div>

      <p className="text-gray-600 mb-4 text-[1rem] 2xl:text-[1.3vw]">
        The Housing Authority of the City of Austin (HACA)
      </p>

      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <div className="flex justify-center items-center bg-teal-500 rounded-lg p-[1rem] 2xl:p-[0.7vw]">
            <FaEnvelope className="text-white  w-[3rem] h-[3rem]  2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </div>
          <div>
            <p className="font-semibold text-[1rem] 2xl:text-[1.3vw]">
              Drop Us :
            </p>
            <p className="text-gray-600 text-[1rem] 2xl:text-[1.2vw]">
              info@haca.com
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 ">
          <div className="flex justify-center items-center bg-teal-500 rounded-lg p-[1rem] 2xl:p-[0.7vw]">
            <FaPhone className="text-white w-[3rem] h-[3rem]  2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </div>

          <div>
            <p className="font-semibold text-[1rem] 2xl:text-[1.3vw]">
              Call Us :
            </p>
            <p className="text-gray-600 text-[1rem] 2xl:text-[1vw]">
              (512) 477-4488 / 1-800-735-2989 or 711
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex justify-center items-center bg-teal-500 rounded-lg p-[1rem] 2xl:p-[0.7vw]">
            <FaFax className="text-white w-[3rem] h-[3rem]  2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
          </div>
          <div>
            <p className="font-semibold text-[1rem] 2xl:text-[1.3vw]">Fax :</p>
            <p className="text-gray-600 text-[1rem] 2xl:text-[1vw]">
              (512) 477-4488 / 1-800-735-2989 or 711
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
