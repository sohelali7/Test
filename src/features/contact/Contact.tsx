
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form/ContactForm";
import { Map } from "./map/Map";

export function Contact(){
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Contact and Message Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ContactDetails />
        <ContactForm />
      </div>

      {/* Map Section */}
      <div className="mt-8">
        <Map/>
      </div>
    </div>
  );
}
 