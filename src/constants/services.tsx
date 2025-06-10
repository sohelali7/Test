export interface ProductFormData {
  name: string;
  description: string;
  sku: string;
  price: number;
  discount: number;
  tax: number;
  finalPrice: string;
  stockQuantity: number;
  lowStockAlert: number;
  manageStock: boolean;
  barcode: string;
  packagingType: string;
  shippingCharges: number;
  deliveryAvailable: boolean;
  gallery: string[];
  status: "Active" | "Inactive" | string;
  isFeatured: boolean;
  categoryId: string;
  subcategoryId: string;
  brandId: string;
  weightDimension: string;
  quantity: number;
  productName: string;
  brand: string;
  weight: string;
}
export interface ProductImageUploaderProps {
  onImageUpload: (image: string) => void;
  onSelected?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Props interface for the GeneralInformation component.
 */
/**
 * Interface for product form data.
 */
export interface IGeneralInformationProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}
