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
// import { useState } from "react";
// import { RxCross1 } from "react-icons/rx";
// import { BiMenuAltRight } from "react-icons/bi";
import { sidebarLinks } from "@/constants";
// import { useState } from "react";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};

export default function RootAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // const toggleSidebar = () => {
  //   setIsSidebarOpen((prev) => !prev);
  // };

    // State to track active sidebar link
    // const [activeLink, setActiveLink] = useState(sidebarLinks[0]?.name || "Default Name");

    // // Function to update active sidebar link
    // const handleSidebarClick = (name: string) => {
    //   setActiveLink(name);
    // };
  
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
          {/* <div className="flex flex-row"> */}
          {/* <div>
              <button
                className="md:hidden absolute top-[11rem] left-4 z-50 p-2 bg-gray-800 text-white rounded-md"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? (
                  <RxCross1
                    size={24}
                    className="text-xl flex lg:hidden cursor-pointer"
                  />
                ) : (
                  <BiMenuAltRight
                    size={24}
                    className="cursor-pointer flex lg:hidden"
                    onClick={toggleSidebar}
                  />
                )}
              </button>
            </div> */}

          <CommonHero breadcrumbs={breadcrumbs} />
          <div className=" relative px-2 md:px-10 2xl:px-[6vw]">
            <div className="py-[2vw]">
              <HeadingTitle
                title="Settings"
                subtitle="Dashboard"
                products={false}
              />
            </div>
            <RoleRedirectWrapper>
            <SidebarLayout sidebarLinks={sidebarLinks}   
            // onClick={handleSidebarClick}

            >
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
