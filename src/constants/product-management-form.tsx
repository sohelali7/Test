export interface IProductFormData {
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
  category:string;
  subCategory:string;
}

export interface IProductImageUploaderProps {
  onImageUpload: (image: string) => void;
}