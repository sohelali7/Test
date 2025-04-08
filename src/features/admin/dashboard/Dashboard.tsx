// Importing dashboard count and recent orders list components from the same folder
import { DashboardCount, RecentOrdersList } from "./component";

// AdminDashBoard Component - Main dashboard view for admin
export function AdminDashBoard() {
  return (
    <div>
      {/* DashboardCount displays total counts like users, sales, orders, etc. */}
      <DashboardCount />

      {/* RecentOrdersList displays a list of the most recent orders */}
      <RecentOrdersList />
    </div>
  );
}
