// "use client";
export const dynamic = 'force-dynamic';
import { AddProductForm } from "@/features/vendor";

/**
 * Page component for adding a new product.
 * This component renders the `AddProductForm` from vendor features.
 * 
 * @returns {JSX.Element} The AddProductForm component.
 */
export default function AddProductFormPage() {
  return <AddProductForm />;
}