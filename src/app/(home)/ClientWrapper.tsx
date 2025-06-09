"use client";

import { ReactQueryProvider } from "@/services/react-query";
import { Footer, Header, SupportDesk } from "@/components";
import { Categories } from "@/components/categories";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function ClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <Header />
      <Categories />
      {children}
      <ToastContainer />
      <SupportDesk />
      <Footer />
    </ReactQueryProvider>
  );
} 