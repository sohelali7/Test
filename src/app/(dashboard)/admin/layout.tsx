import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import {
  Footer,
  Header,
  Categories,
  HeadingTitle,
  RoleRedirectWrapper,
  SidebarLayout,
  SupportDesk,
} from "@/components";
import { Montserrat } from "next/font/google";
import { Metadata } from "next";
import { sidebarLinks } from "@/constants";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};

export default function RootAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body
          className={`${montserrat.className} flex flex-col justify-between`}
        >
          <Header />
          <Categories />
          <div className="px-2 md:px-10 2xl:px-[6vw]">
            <div className="py-[2vw]">
              <HeadingTitle
                title="Settings"
                subtitle="Dashboard"
                products={false}
              />
            </div>
            <RoleRedirectWrapper>
              <SidebarLayout sidebarLinks={sidebarLinks}>
                {children}
              </SidebarLayout>
            </RoleRedirectWrapper>
          </div>
          <SupportDesk />  
          <Footer />
        </body>
      </html>
    </ReactQueryProvider>
  );
}
