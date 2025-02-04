import type { Metadata } from "next";
import { ReactQueryProvider } from "@/services/react-query";
import { Categories, Footer, Header } from "@/components";
import { Inter } from "next/font/google";
import "../globals.css";
import { SupportDesk } from "@/components/support-desk";

const montserrat = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "asrae",
  description: "This is asrae web app",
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
          <SupportDesk/>
          <Footer />
        </body>
      </html>
    </ReactQueryProvider>
  );
}
