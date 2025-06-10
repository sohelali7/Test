import "../../globals.css";
import { Metadata } from "next";
import { AdminClientWrapper } from "./AdminClientWrapper";

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is asrae market web app",
};

export default function RootAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex justify-between">
        <AdminClientWrapper>{children}</AdminClientWrapper>
      </body>
    </html>
  );
}
