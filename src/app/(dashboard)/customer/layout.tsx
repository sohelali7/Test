import "../../globals.css";
import { Montserrat } from "next/font/google";
import { CustomerClientWrapper } from "./CustomerClientWrapper";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata = {
  title: "Asrae",
  description: "This is asrae market web app",
};

export default function RootCustomerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} flex flex-col justify-between`}>
        <CustomerClientWrapper>{children}</CustomerClientWrapper>
      </body>
    </html>
  );
}
