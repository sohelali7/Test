"use client";
import { Button, InputField } from "@/components";
import { useState } from "react";

/**
 * ContactForm Component
 *
 * This component renders a contact form with fields for name, email, phone, and message.
 * It maintains state using the useState hook and handles user input dynamically.
 * On form submission, it logs the form data to the console.
 */
export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-[#fefaff] rounded-lg p-6">
      <h2 className="text-[1.2rem] 2xl:text-[1.3vw] font-semibold mb-4">
        Send Message
      </h2>
      <div className="border-b-2 border-purple-700 w-[3rem] mt-2 mb-4 " />
      <div onSubmit={handleSubmit} className="space-y-4">
        <InputField
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <InputField
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <InputField
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md focus-border focus:border-red-600 h-24 text-[1rem] 2xl:text-[1.2vw]"
        />
        <Button
        customeclass=""
          type="submit"
          title="Send Message"
          className="w-full bg-teal-500 text-white py-2 2xl:py-[0.8vw] rounded-md hover:bg-teal-600 "
        />
      </div>
    </div>
  );
}
