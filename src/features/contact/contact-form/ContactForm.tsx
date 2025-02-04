"use client";
import { Button, InputField } from "@/components";
import { useState } from "react";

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
      <h2 className="text-xl font-semibold mb-4">Send Message</h2>
      <div className="border-b-2 border-purple-700 w-[3rem] mb-6 "/>
      <div onSubmit={handleSubmit} className="space-y-4">
        <InputField
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md"
        />
        <InputField
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md"
        />
        <InputField
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md"
        />
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md h-24"
        />
        <Button
          type="submit"
          title="Send Message"
          className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600"
        />
      </div>
    </div>
  );
}

