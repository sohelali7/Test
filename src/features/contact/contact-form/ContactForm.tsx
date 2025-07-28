"use client";
import { Button, InputField } from "@/components";
import { useForm } from "react-hook-form";
import { useCreateSupportMessageMutation } from "@/services";
import { toast } from "react-toastify";

type FormValues = {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const { onSupportMessage, isPending } = useCreateSupportMessageMutation({
    onSuccessCallback: (data) => {
      toast.success(data?.message || "Message sent successfully!");
      reset(); // Reset the form after success
    },
    onErrorCallback: (error) => {
      toast.error(error?.message || "Something went wrong!");
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Submitting form data:", data);
    onSupportMessage(data); // API mutation
  };

  return (
    <div className="bg-[#fefaff] rounded-lg p-6">
      <h2 className="text-[1.2rem] 2xl:text-[1.3vw] font-semibold mb-4">
        Send Message
      </h2>
      <div className="border-b-2 border-purple-700 w-[3rem] mt-2 mb-4" />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputField
          type="text"
          placeholder="Name"
          {...register("fullName", { required: "Name is required" })}
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm">{errors.fullName.message}</p>
        )}

        <InputField
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        <InputField
          type="text"
          placeholder="Phone"
          {...register("mobile", { required: "Phone is required" })}
        />
        {errors.mobile && (
          <p className="text-red-500 text-sm">{errors.mobile.message}</p>
        )}

        <InputField
          type="text"
          placeholder="Subject"
          {...register("subject", { required: "Subject is required" })}
        />
        {errors.subject && (
          <p className="text-red-500 text-sm">{errors.subject.message}</p>
        )}

        <textarea
          placeholder="Message"
          {...register("message", { required: "Message is required" })}
          className="w-full px-4 py-2 border border-gray-500 rounded-md h-24 text-[1rem] 2xl:text-[1.2vw]
             focus:outline-none focus:border-gray-500 focus:ring-0"
        />
        {errors.message && (
          <p className="text-red-500 text-sm">{errors.message.message}</p>
        )}

        <Button
          type="submit"
          title={isPending ? "Sending..." : "Send Message"}
          // disabled={isPending}
          customeclass="w-full bg-teal-500 text-white py-2 2xl:py-[0.8vw] rounded-md hover:bg-teal-600"
        />
      </form>
    </div>
  );
}
