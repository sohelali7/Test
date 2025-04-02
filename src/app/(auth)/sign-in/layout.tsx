import type { Metadata } from "next";
import localFont from "next/font/local";
import "../../globals.css";
import { ToastContainer } from "react-toastify";
import { ReactQueryProvider } from "@/services/react-query";

/**
 * TODO: Update the fonts as per the design from  Figma.
 */
const geistSans = localFont({
  src: "../../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          {children}
          <ToastContainer />
        </body>
      </html>
    </ReactQueryProvider>
  );
}
