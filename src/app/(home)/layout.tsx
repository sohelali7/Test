import type { Metadata } from "next";
import { ReactQueryProvider } from "@/services/react-query";
import { Footer, Header, SupportDesk } from "@/components";
import { Inter } from "next/font/google";
import "../globals.css";
import { Categories } from "@/components/categories";

const montserrat = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is asrae market web app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body className={`${montserrat.className}`}>
          <Header />
          <Categories />
          {children}
          <SupportDesk />
          <Footer />
        </body>
      </html>
    </ReactQueryProvider>
  );
}
