"use client";

import { ServicesDate } from "@/features";
import { Suspense } from "react";

/**
 * Renders the Cleaning Services Model Page.
 *
 * This component uses `Suspense` to handle lazy loading of the `Property` component.
 * While the `Property` component is loading, a fallback message ("Loading...") is displayed.
 *
 * @returns {JSX.Element} The rendered CleaningServicesModelPage component.
 */
export default function CleaningServicesModelPage(): JSX.Element {
  return (
    <main>
      {/* Suspense will show fallback content until the Property component is loaded */}
      <Suspense fallback={<div>Loading...</div>}>
        <ServicesDate />
      </Suspense>
    </main>
  );
}

