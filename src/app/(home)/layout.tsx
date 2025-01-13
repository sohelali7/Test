import type { Metadata } from "next";
import { ReactQueryProvider } from "@/services/react-query";
import { Footer } from "@/components";
import { Montserrat } from "next/font/google"
import "../globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Carpet-market",
  description:
    "This is carpet market web app",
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
          className={`${montserrat.className}`}
        >
          {children}
          <Footer />
        </body>
      </html>
    </ReactQueryProvider>
  );
}
