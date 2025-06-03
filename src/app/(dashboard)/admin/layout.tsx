"use client ";
// Importing global CSS styles
import "../../globals.css";

// React Query Provider for managing server state
import { ReactQueryProvider } from "@/services/react-query";

// Common layout and UI components
import {
  CommonHeader,
  CommonSidebarLayout,
  RoleRedirectWrapper,
} from "@/components";

// Toast notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Sidebar links specific to the admin panel
import { adminSidebarLinks } from "@/constants";

// Metadata for the admin layout (title and description for SEO)
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Asrae", // Page title
  description: "This is asrae market web app", // Page description
};

// Root layout for admin pages
export default function RootAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode; // Children passed from each admin page
}>) {
  return (
    // Wrapping the layout with ReactQueryProvider (handles API data caching, etc.)
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body className="flex justify-between">
          {/* Protecting routes based on role */}
          <RoleRedirectWrapper allowedRoles={["admin"]} redirectTo="/">
            {/* Layout with sidebar and header */}
            <CommonSidebarLayout sidebarLinks={adminSidebarLinks}>
              {/* Header for all admin pages */}
              <CommonHeader />

              {/* Page-specific content */}
              {children}

              {/* Toast notifications (e.g., success/error messages) */}
              <ToastContainer />
            </CommonSidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
