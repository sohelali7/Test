import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { ClientWrapper } from "./ClientWrapper";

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
    <html lang="en">
      <body className={`${montserrat.className}`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
