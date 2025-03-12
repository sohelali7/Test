export interface ProductFormData {
  productName: string;
  brand: string;
  sku: string;
  description: string;
  price: string;
  discount: string;
  tax: string;
  finalPrice: string;
  stockQuantity: string;
  lowStockAlert: string;
  weight: string;
  shippingCharges: string;
}
export interface ProductImageUploaderProps {
    onImageUpload: (image: string) => void;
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
