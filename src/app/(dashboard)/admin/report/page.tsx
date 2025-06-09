
/**
 * ReportPage Component
 * --------------------
 * This page serves as the entry point for the Reports section of the dashboard.
 * It imports and renders the `Reports` component from the `features` directory.
 *
 * Route: /report (or a similar path based on routing)
 *
 * @returns {JSX.Element} The rendered Reports component
 */
// "use client";
export const dynamic = 'force-dynamic';
import { Reports } from "@/features/admin";

export default function ReportPage(): JSX.Element {
  /**
   * ReportPage
   *
   * The main component rendered when the /report route is accessed.
   */
  return <Reports/>;
}
