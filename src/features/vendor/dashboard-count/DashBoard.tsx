import { DashboardCount, RecentOrdersList } from "./component";

export function DashBoard() {
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      <DashboardCount />
      <RecentOrdersList />
    </div>
  );
}
