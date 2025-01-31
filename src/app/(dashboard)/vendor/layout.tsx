import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import { RoleRedirectWrapper, SidebarLayout } from "@/components";
import { Montserrat } from "next/font/google";
import { Metadata } from "next";
import { UserIcon } from "@/features";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Carpet-market",
  description: "This is carpet market web app",
};

const sidebarLinks = [
  {
    name: "Dashboard",
    path: "/vendor/dashboard",
    grayIcon: <UserIcon/>,
    blackIcon: <UserIcon/>,
  },
];

export default function RootVendorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body className={`${montserrat.className} flex justify-between`}>
        <RoleRedirectWrapper allowedRoles={["vendor"]} redirectTo="/">
            <SidebarLayout sidebarLinks={sidebarLinks}>
              {children}
            </SidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
