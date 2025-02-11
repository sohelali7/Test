
import { HeadingTitle } from "@/components";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form/ContactForm";
import { Map } from "./map/Map";

export function Contact(){
  return (
    <div>
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        <div className="flex justify-center items-center ">
          <HeadingTitle
            title="Contact -"
            subtitle="Get In Touch"
            products={false}
          />
        </div>

        {/* Contact and Message Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ContactDetails />
          <ContactForm />
        </div>

        {/* Map Section */}
      </div>
      <div className="mt-8 2xl:mt-[2vw] ">
        <Map />
      </div>
    </div>
  );
}
 