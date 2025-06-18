"use client";

import { ReactQueryProvider } from "@/services/react-query";
import { Footer, Header, SupportDesk } from "@/components";
import { Categories } from "@/components/categories";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

// Load your Stripe publishable key (never secret key here)
const stripePromise = loadStripe(process.env.NEXT_STRIPE_PUBLISHABLE_KEY || "");

export function ClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <Elements stripe={stripePromise}>
        <Header />
        <Categories />
        {children}
        <ToastContainer />
        <SupportDesk />
        <Footer />
      </Elements>
    </ReactQueryProvider>
  );
}
