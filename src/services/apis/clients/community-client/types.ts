import { StaticImageData } from "next/image";
import { ReactNode } from "react";

/**
 * Sample format to be passed to the login form
 */
export interface ILoginPayload {
  email: string;
  password: string;
}

export type TCategory = {
  count: string;
  label: string;
  id: string;
  name: string;
  image: string[];
  href: string;
};
/**
 * This API response of all the category on the platform
 */
export interface ICategoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: TCategory[];
}

export type TSubCategory = {
  categoryId: string;
  id: string;
  name: string;
  length: number;
};
/**
 * This API response of all the category on the platform
 */
export interface ISubCategoryResponse {
  status: boolean;
  message: string;
  data: TSubCategory[];
}

export type TSingleSubCategory = {
  categoryId: string;
  id: string;
  name: string;
  length: number;
};
/**
 * This API response of all the category on the platform
 */
export interface ISingleSubCategoryResponse {
  status: boolean;
  message: string;
  data: TSingleSubCategory[];
}

export interface ICreateProductPayload {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  width: number;
  height: number;
  material: string;
  color: string;
  fabric: string;
  weight: number;
  shape: string;
  quantity: number;
  category: string;
  gallery: string[];
  isApproved: boolean;
  vendorId: string;
  subCategory: string;
}

export type TNewArrival = {
  id: number;
  name: string;
  originalPrice: string;
  price: string;
  image: StaticImageData;
  rating: number;
  discount: string;
};

export interface INewArrivalResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface IFreshPicksResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}
export type TElectronic = {
  id: number;
  name: string;
  category: string;
  image: StaticImageData;
};

export interface IElectronicRangeResponse {
  status: boolean;
  message: string;
  success: true;
  data: TElectronic[];
}

export interface IUltimateFashionResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface ILimitedEditionResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface ISupportDeskResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface IQuickLinkResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface IInfoHomeResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface IOrderHistoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface IWishListItem {
  created_at: string;
  id: string;
  product: {
    created_at: string;
    description: string;
    discount: number;
    image: StaticImageData;
    id: string;
    isApproved: boolean;
    isFeatured: boolean;
    name: string;
    price: number;
    quantity: number;
    status: string;
    updated_at: string;
  };
  updated_at: string;
}

export interface IWishListResponse {
  status: boolean;
  message: string;
  success: true;
  data: IWishListItem[];
}
export type TServices = {
  priceType: string;
  rating: number;

  slug: ReactNode;
  created_at: string;
  description: string;
  discount: number;
  image: StaticImageData;
  id: string;
  isApproved: boolean;
  isFeatured: boolean;
  name: string;
  price: number;
  quantity: number;
  status: string;
  updated_at: string;
  href: string;
};

/**
 * This API response of all the category on the platform
 */
export interface IServicesResponse {
  status: boolean;
  message: string;
  success: true;
  data: TServices[];
}
export interface ISubServicesResponse {
  status: boolean;
  message: string;
  success: true;
  data: TServices[];
}

export interface IPackagesResponse {
  status: boolean;
  message: string;
  success: true;
  data: TServices[];
}

export type IProductList = {
  id: string;
  rating: number;
  originalPrice: number;
  slug: ReactNode;
  created_at: string;
  description: string;
  discount: number;
  gallery: string[];
  price: string;
  name: string;
};

export interface IPackagesResponse {
  status: boolean;
  message: string;
  success: true;
  data: TServices[];
}

/**
 * This API response of all the category on the platform
 */
export interface IServicesResponse {
  status: boolean;
  message: string;
  success: true;
  data: TServices[];
}

export type TOfferProduct = {
  title: string;
  id: string;
  isApproved: boolean;
  isFeatured: boolean;
  name: string;
  price: number;
  quantity: number;
  status: string;
  updated_at: string;
  href: string;
};

export interface IProductListingResponse {
  status: boolean;
  message: string;
  success: true;
  data: IProductList[];
}

export type IProductDetails = {
  rating: number;
  originalPrice: number;
  slug: ReactNode;
  created_at: string;
  description: string;
  discount: number;
  gallery: string[];
  id: string;
  isApproved: boolean;
  isFeatured: boolean;
  name: string;
  price: number;
  quantity: number;
  status: string;
  updated_at: string;
  href: string;
};

export interface IProductDetailsResponse {
  status: boolean;
  message: string;
  success: true;
  data: IProductDetails;
}

export type IProductFilter = {
  rating: number;
  originalPrice: number;
  created_at: string;
  description: string;
  discount: number;
  gallery: string[];
  id: string;
  isApproved: boolean;
  isFeatured: boolean;
  name: string;
  price: number;
  quantity: number;
  status: string;
  updated_at: string;
};

export interface IProductFilterResponse {
  status: boolean;
  message: string;
  success: true;
  data: IProductFilter;
}

/**
 *
 * This API response of all the category on the platform
 */
export interface IOfferResponse {
  status: boolean;
  message: string;
  success: true;
  data: IOfferResponse;
}

export type TClothingProduct = {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags: string[] | null;
  offer: string | null;
  productQuantity?: number;
};
/**
 * This API response of all the Clothing on the platform
 */
export interface IClothingResponse {
  status: boolean;
  message: string;
  success: true;
  data: TClothingProduct[];
}

/**
 * This API response of Vendor Product Management list  on the platform
 */

export type IProductManagementListResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  category:string
  description: string;
  price: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags: string[] | null;
  offer: string | null;
  productQuantity?: number;
};
export interface IProductManagementListResponse {
  status: boolean;
  message: string;
  data: IProductManagementListResponseData[];
}

export type IVendorServiceListResponseData = {
  priceType: string;
  rating: number;
  slug: ReactNode;
  created_at: string;
  description: string;
  discount: number;
  image: StaticImageData;
  isApproved: boolean;
  isFeatured: boolean;
  name: string;
  price: number;
  updated_at: string;
  category: string;
  id: string;
  customer: string;
  products: string; // Product(s)
  quantity: number;
  orderDate: string;
  deliveryStatus: "Pending" | "Delivered" | "Cancelled";
  total: number;
  paymentStatus: "Paid" | "Pending" | "Failed";
  status: string;
  action?: string;
  service?:string
};
export interface IVendorServiceListResponse {
  status: boolean;
  message: string;
  data: IVendorServiceListResponseData[];
}
 
export interface ICreateVendorServicesResponseData {
  orderNumber: string;
  totalAmount: number;
  paymentMethod: string;
  deliveryMethod: string;
  customerId: string;
}

export interface ICreateVendorServicesResponse {
  status: string;
  message: string;
  data: ICreateVendorServicesResponseData;
}

export interface ICreateServicesPayload {
  userType: string;
  // guestUser?: ICreateProductGuestDetail;
  customerId?: string;
  // orderItems: ICreateProductOrderItem[];
  totalAmount: number;
  paymentMethod: string;
  deliveryMethod: string;
}

export interface ICreateVendorProductResponseData {
  orderNumber: string;
  totalAmount: number;
  paymentMethod: string;
  deliveryMethod: string;
  customerId: string;
}
export interface ICreateVendorProductResponse {
  status: string;
  message: string;
  data: ICreateVendorProductResponseData;
}
export interface ICreateVendorProductPayload {
  userType: string;
  // guestUser?: ICreateProductGuestDetail;
  customerId?: string;
  // orderItems: ICreateProductOrderItem[];
  totalAmount: number;
  paymentMethod: string;
  deliveryMethod: string;
}
