"use client";

import { VendorHeadingTitle } from "@/components";
import { ReportCard, ReportChart, } from "./components";

// Component definition
export function Reports(): JSX.Element {
  return (
    <div className=" bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      <VendorHeadingTitle
        title="Report"
        breadcrumbs={[
          { label: "Dashboard", href: "/admin/report" },
          { label: "Report" },
        ]}
      />
      <div className="mb-[2rem]">
        {/*  Card Container */}
        <ReportCard />
      </div>
      <div>
        {/*  Chart Container */}
        <ReportChart />
      </div>
    </div>
  );
}
