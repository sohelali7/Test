import "../../globals.css";
import { Metadata } from "next";
import { VendorClientWrapper } from "./VendorClientWrapper";

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is asrae market web app",
};

export default function RootVendorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex justify-between">
        <VendorClientWrapper>{children}</VendorClientWrapper>
      </body>
    </html>
  );
}
