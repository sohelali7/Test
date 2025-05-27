// Move metadata declaration outside of the "use client" component
// "use client"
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
  CommonHero,
} from "@/components";
import { Montserrat } from "next/font/google";
import { sidebarLinks } from "@/constants";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};

export default function RootCustomerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Breadcrumbs update dynamically
  const breadcrumbs = [
    { label: "Dashboard", href: "#" },
    // { label: activeLink },
  ];

  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body
          className={`${montserrat.className} flex flex-col justify-between`}
        >
          <Header />
          <Categories />
          <CommonHero breadcrumbs={breadcrumbs} />
          <div className=" relative px-2 md:px-10 2xl:px-[6vw]">
            <div className="py-[2vw]">
              <HeadingTitle
                title="Settings"
                subtitle="Dashboard"
                products={false}
              />
            </div>
            <RoleRedirectWrapper allowedRoles={["user"]} redirectTo="/">
              <SidebarLayout sidebarLinks={sidebarLinks}>
                {children}
              </SidebarLayout>
            </RoleRedirectWrapper>
          </div>
          {/* </div> */}
          <SupportDesk />
          <Footer />
        </body>
      </html>
    </ReactQueryProvider>
  );
}
