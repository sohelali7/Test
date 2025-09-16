// import { IActiveSession } from "@/services/stores";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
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
  data: TCategory[];
}

export interface Category {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
}

export interface TSubCategory {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  categoryId: Category;
}

/**
 * This API response of all the category on the platform
 */
export interface ISubCategoryResponse {
  status: boolean;
  message: string;
  data: TSubCategory[];
}

export interface ISubCategory {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
}

export interface ICategory {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  subcategories: ISubCategory[];
}

/**
 * This API response of all the subcategories on the platform
 */
export interface ISingleSubCategoryResponse {
  status: boolean;
  message: string;
  data: ICategory[];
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
  id: string;
  created_at: string;
  updated_at?: string;
  name: string;
  description?: string;
  price: number;
  finalPrice?: number;
  productQuantity: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved?: boolean;
  status: string;
  isFeatured?: boolean;
  total: number;
  stockQuantity: number;
  rating: number;
  popularTags?: string[] | null;
  offer: string | null;
  vendorId?: IVendor | string;
  isFavorite: boolean;
};

export interface IVendor {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  username: string;
  role: string;
  status: string;
  isVendorApproved: boolean;
  city: string;
  country: string;
  address: string;
  photo: string;
}

export interface INewArrivalResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}

export interface TFreshPicksResponseData {
  products: TNewArrival[];
  summary: {
    totalProducts: number;
    totalQuantity: number;
    totalRevenue: number;
  };
}

export interface IFreshPicksResponse {
  status: boolean;
  message: string;
  success: true;
  data: TFreshPicksResponseData;
}

export type TElectronic = {
  id: string;
  created_at: string;
  updated_at: string;
  productId: string;
  name: string;
  description: string;
  sku: string;
  price: number;
  discount: string;
  tax: number;
  finalPrice: number;
  weightDimension: string;
  stockQuantity: number;
  productQuantity: number;
  quantity: number;
  total: number;
  lowStockAlert: number;
  manageStock: boolean;
  barcode: string;
  weight: number;
  length: number | null;
  material: string;
  color: string;
  width: number | null;
  height: number | null;
  packagingType: string;
  shippingCharges: number;
  deliveryAvailable: boolean;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags?: string[] | null;
  isFavorite: boolean;
  brandName: string;
  type: string | null;
  variantPrices: string;
  size: string;

  vendorId: {
    id: string;
    created_at: string;
    updated_at: string;
    userId: string | null;
    name: string;
    lastName: string | null;
    fullName: string | null;
    storeName: string | null;
    email: string;
    phoneNumber: string;
    businessType: string | null;
    userType: string;
    city: string;
    country: string;
    address: string;
    registrationId: string | null;
    businessLicense: string | null;
    username: string;
    role: string;
    photo: string;
    status: string;
    isVendorApproved: boolean;
    provider: string | null;
    providerId: string | null;
    authToken: string | null;
    refreshToken: string | null;
    isSocialLogin: boolean;
    otp: string;
    otpExpiresAt: string;
    isOtpVerified: boolean;
  };

  category: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };

  subcategory: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };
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

export interface IOffer {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  discount: number;
  startDate: string;
  endDate: string;
  status: boolean;
  image: string;
  time: string;
  offerCategory: string;
}

export interface ILimitedEditionResponse {
  status: boolean;
  message: string;
  success: true;
  data: IOffer[];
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

export interface IOrderHistory {
  id: string;
  orderId: string;
  date: string;
  total: number;
  status: "Pending" | "In Progress" | "Completed" | "Cancelled";
  action: string;
  created_at: string;
  updated_at: string;
  orderNumber: string;
  totalAmount: number;
  orderStatus: "PENDING" | "PROCESSING" | "ON_THE_WAY" | "COMPLETED" | string;
  paymentMethod: "Pending" | "In Progress" | "Completed" | "Cancelled";
  deliveryMethod: string;
  paymentStatus: string;
  message: string;
  orderDate: string;
  deliveredAt: string;
  customerId: IUserdetails;
  orderItems: IOrderItem[];
}

export interface IOrderHistoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: IOrderHistory[];
}

export interface IWishListItemData {
  id: string;
  created_at: string;
  updated_at: string;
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
}

export interface IWishListResponse {
  status: boolean;
  message: string;
  data: IWishListItemData[];
}
export type TServices = {
  // icon: string;
  id: string;
  created_at: string;
  updated_at: string;
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
  name: string;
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
  popularTags?: string[] | null;
  rating: number;
  originalPrice?: number;
  created_at: string;
  updated_at?: string;
  description?: string;
  discount: number;
  gallery: string[];
  isApproved?: boolean;
  isFeatured?: boolean;
  name: string;
  price: number;
  quantity: number;
  status: string;
  isFavorite: boolean;
  productQuantity: number;
  stockQuantity: number;
  offer: string;
  finalPrice: number;
  vendorId: string;
  total: number;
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
  message: string;
  success: true;
  data: IProductList[];
}

export type IProductDetails = {
  id: string;
  name: string;
  price: number;
  finalPrice: number;
  oldPrice: number;
  discount: number;
  weight: string;
  stockStatus: string;
  color: string;
  type: string;
  sku: string;
  rating: number;
  review: number;
  brand: string;
  gallery: string[];
  description: string;
  categories: string[];
  tags: string[];
  originalPrice: number;
  slug: ReactNode;
  created_at: string;
  isApproved: boolean;
  isFeatured: boolean;
  isFavorite: boolean;
  quantity: number;
  productQuantity: number;
  status: string;
  updated_at: string;
  href: string;
  stockQuantity?: number;
  popularTags: string[] | null;
  offer: string | null;

  vendorId: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
  };
  category: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };

  subcategory: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };
};

export interface IProductDetailsResponse {
  message: string;
  success: true;
  product: IProductDetails;
}

export type IProductFilter = {
  id: string;
  popularTags?: string[] | null;
  rating: number;
  originalPrice?: number;
  created_at: string;
  updated_at?: string;
  description?: string;
  discount: number;
  gallery: string[];
  isApproved?: boolean;
  isFeatured?: boolean;
  name: string;
  price: number;
  quantity: number;
  status: string;
  isFavorite: boolean;
  productQuantity: number;
  stockQuantity: number;
  offer: string;
  finalPrice?: number;
  vendorId?: string;
  total: number;
};

export interface IProductFilterResponse {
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
  finalPrice: number;
  price: number;
  productQuantity: number;
  total: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags?: string[] | null;
  offer: string;
  stockQuantity?: number;
  vendorId: string;
  isFavorite: boolean;
};

export interface IClothingResponse {
  status: boolean;
  message: string;
  success: true;
  data: TClothingProduct[];
}

/**
 * This API response of Vendor Product Management list  on the platform
 */

export interface ProductFormData {
  name: string;
  description: string;
  sku: string;
  price: number;
  discount: number;
  tax: number;
  stockQuantity: number;
  lowStockAlert: number;
  manageStock: string;
  barcode: string;
  packagingType: string;
  shippingCharges: number;
  deliveryAvailable: string;
  gallery: string[];
  status: "Active" | "Inactive" | string;
  isFeatured: boolean;
  categoryId: string;
  subcategoryId: string;
  finalPrice: string;
  weightDimension: string;
  quantity: number;
  popularTags: string[];
  material: string;
  color: string;
  brandName: string;
  variantPrices: number;
  size: string;
  weight: string;
  category: {
    created_at: string;
    id: string;
    name: string;
    updated_at: string;
  };
  subcategory: {
    created_at: string;
    id: string;
    name: string;
    updated_at: string;
  };
}

export type IProductManagementListResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  productId: string;
  category: {
    created_at: string;
    id: string;
    name: string;
    updated_at: string;
  };
  subcategory: {
    created_at: string;
    id: string;
    name: string;
    updated_at: string;
  };
  description: string;
  price: number;
  quantity: number;
  discount: number;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags?: string[] | null;
  offer: string;
  stockQuantity?: number;
};

export interface IProductManagementListResponse {
  status: boolean;
  message: string;
  data: IProductManagementListResponseData[];
}

export interface Package {
  id: string;
  name: string;
  description: string;
  rating: number;
  duration: string;
  price: string; // or number, depending on your backend
  priceType: "flat" | "hourly" | string;
  image: string;
}

export interface IVendorServiceListResponseData {
  id: string;
  addServiceId: string;
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  status: "Active" | "Inactive" | string;
  created_at: string; // ISO timestamp
  updated_at: string;
  subservices: Subservice[];
  packages: Package[];
}

export interface IVendorServiceListResponse {
  status: boolean;
  message: string;
  data: IVendorServiceListResponseData[];
}

export interface ICreateVendorServicesResponseData {
  id: string;
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
  vendorId: string;
  subservices: {
    name: string;
    image: string;
    packages: {
      name: string;
      description: string;
      rating: number;
      duration: string;
      price: number;
      priceType: string;
      image: string;
    }[];
  }[];
}
export interface ICreateVendorServicesResponse {
  status: string;
  message: string;
  data: ICreateVendorServicesResponseData;
}

export interface ICreateServicesPayload {
  vendorId?: string;
  serviceName?: string;
  subCategory?: boolean;
  imageUrl?: string;
  status?: string;
  subservices?: {
    id: string;
    name: string;
    image: string;
    packages?: {
      id: string;
      name: string;
      description: string;
      rating: number;
      duration: string;
      price: number;
      priceType: string;
      image: string;
    }[];
  }[];
  packages?: {
    name: string;
    description: string;
    rating: number;
    duration: string;
    price: number;
    priceType: string;
    image: string;
  }[];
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
  vendorId?: string;
  totalAmount: number;
  paymentMethod: string;
  deliveryMethod: string;
}

export type ICreateProductCategoryResponseData = {
  count: string;
  label: string;
  id: string;
  name: string;
  image: string[];
};

export interface ICreateProductCategoryResponse {
  status: boolean;
  message: string;
  data: ICreateProductCategoryResponseData;
}

export interface ICreateProductCategoryPayload {
  name: string;
}

export type ICreateWishListResponseData = {
  count: string;
  label: string;
  id: string;
  name: string;
  image: string[];
  // message: string;
};

export interface ICreateWishListResponse {
  status: boolean;
  message: string;
  data: ICreateWishListResponseData;
}
export interface ICreateWishListPayload {
  productId: string;
  action: string;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface ILoginUserResponse {
  status: string;
  access_token: string;
  refresh_token: string;
  user: TUserProfileResponseData;
}
/**
 * This LoginUser API response of all the IProduct on the platform
 */
export interface ILoginUserResponseData {
  data: ILoginUserResponse;
  // profileData: TUserProfileResponseData;
}

export type TVendorInventoryResponseData = {
  categoryId: string;
  subcategoryId: string;
  profileImage: string;
  address: string;
  email: string;
  name: string;
  id: string;
  productId: string;
  productName: string;
  updated_at: string;
  supplier: string;
  stockQuantity: number;
  unitPrice: number;
  totalValue: number;
  status: string;
  message: string;
  category: {
    toLowerCase(): unknown;
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };
  subcategory: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };
};
export interface IVendorInventoryResponse {
  status: string;
  message: string;
  data: TVendorInventoryResponseData[];
}

export interface IAddVendorInventoryResponse {
  status: string;
  message: string;
  data: TVendorInventoryResponseData[];
}
export interface IUpdateVendorInventoryResponse {
  status: string;
  message: string;
  data: TVendorInventoryResponseData;
}

export interface IUpdateInventoryResponsePayload {
  id: string;
  payload: IVendorInventoryResponsePayload;
}

export interface IVendorInventoryResponsePayload {
  productName: string;
  categoryId: string;
  subcategoryId: string;
  stockQuantity: number;
  unitPrice: number;
  totalValue: number;
  supplier: string;
  status: string;
}

export interface IDeleteProductResponse {
  status: string;
  message: string;
}

export type ICreateSupportResponseData = {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export interface IGetSupportResponse {
  status: boolean;
  message: string;
  data: ICreateSupportResponseData[];
}

export interface ICreateSupportResponse {
  status: boolean;
  message: string;
  data: ICreateSupportResponseData;
}

export interface ICreateSupportPayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

export type ISupportListResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export interface IVendorSupportListResponse {
  status: boolean;
  message: string;
  data: ISupportListResponseData[];
}

export type IVendorBrandListResponseData = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  logo: string;
};

export interface IVendorBrandListResponse {
  status: boolean;
  message: string;
  data: IVendorBrandListResponseData[];
}
/**
 * This API response of all the IUserdetails on the platform
 */
export interface IUserdetails {
  billingAddress: string;
  id: string;
  orderNumber: string;
  category: string;
  customerId: string;
  products: string; // Product(s)
  Quantity: number;
  created_at: string;
  updated_at: string;
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: string;
  photo: string;
  isVendorApproved: boolean;
  provider: string;
  providerId: string;
  authToken: string;
  refreshToken: string;
  isSocialLogin: boolean;
  otp: string;
  otpExpiresAt: string;
  isOtpVerified: boolean;
}

/**
 * This API response of all the IProduct on the platform
 */
export interface IProduct {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  sku: string;
  price: number;
  discount: number;
  tax: number;
  finalPrice: number;
  weightDimension: string;
  stockQuantity: number;
  lowStockAlert: number;
  manageStock: boolean;
  barcode: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  packagingType: string;
  shippingCharges: number;
  deliveryAvailable: boolean;
  gallery: string | StaticImport;
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags?: string[] | null;
  isFavorite: boolean;
}
/**
 * This API response of all the IOrderItem on the platform
 */
export interface IOrderItem {
  productName: string;
  id: string;
  orderDate: string;
  created_at: string;
  updated_at: string;
  quantity: number;
  price: number;
  vendorId: IUserdetails;
  productId: IProduct;
}
/**
 * This API response of all the interface in use  TVendorOrderListResponseData on the platform
 */
export interface TVendorOrderListResponseData {
  id: string;
  created_at: string;
  updated_at: string;
  orderNumber: string;
  price?: number;
  totalAmount: number;
  orderStatus: string;
  paymentMethod: string;
  deliveryMethod: string;
  paymentStatus: string;
  message: string;
  orderDate: string;
  deliveredAt: string;
  customerId: IUserdetails;
  orderItems: IOrderItem[];
  billingAddress: string;
}

export interface IVendorGetOrderListResponse {
  status: string;
  message: string;
  data: TVendorOrderListResponseData[];
}

export interface IAddVendorOrderResponse {
  status: string;
  message: string;
  data: TVendorOrderListResponseData;
}

export interface IVendorOrderListResponsePayload {
  productName: string;
  categoryId: string;
  category: string;
  subcategoryId: string;
  stockQuantity: number;
  unitPrice: number;
  totalValue: number;
  supplier: string;
  status: string;
}

export interface IUpdateVendorOrderListResponsePayload {
  id: string;
  payload: IVendorOrderListResponsePayload;
}

export type TMyBookingListResponseData = {
  id: string;
  orderId: string;
  customerName: string;
  serviceName: string;
  orderDate: string;
  orderBookStatus:
    | "PENDING"
    | "PROCESSING"
    | "ON_THE_WAY"
    | "COMPLETED"
    | string;
  status: "Accepted" | "Rejected" | "Pending" | string;
  totalAmount: string;
};

export interface IMyBookingListResponse {
  status: boolean;
  message: string;
  data: TAdminGetBookingDetailsResponseData[];
}

export interface ICreateVendorAccountPayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

export type TCreateVendorAccountResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export interface ICreateVendorAccountResponse {
  status: boolean;
  message: string;
  data: TCreateVendorAccountResponseData[];
}

export interface ICreateServicePayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}
/**
 * This API Payload of Update Service Payload Data on the platform
 */
export interface IUpdateServicePayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

/**
 * This API response of Create Service Response Data on the platform
 */
export type TCreateServiceResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export interface ICreateServiceResponse {
  status: boolean;
  message: string;
  data: TCreateServiceResponseData[];
}

export interface ICreateProductFormPayload {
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
}

/**
 * This API response of Update Service Response Data on the platform
 */
export interface IUpdateServiceResponseData {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

/**
 * This API response of Create Service Response on the platform
 */
export interface ICreateServiceResponse {
  status: boolean;
  message: string;
  data: IUpdateServiceResponseData[];
}
/**
 * This API response of Create Product Payload on the platform
 */
export interface ICreateProductPayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}
/**
 * This API response of Create Product Response Data on the platform
 */
export type TCreateProductResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};
/**
 * This API response of Create Product Response on the platform
 */
export interface ICreateProductResponse {
  status: string;
  message: string;
  product: ProductFormData;
}

export type TOrderDetailsListResponseData = {
  id: string;
  name: string;
};

export interface IOrderDetailsListResponse {
  status: boolean;
  message: string;
  data: TOrderDetailsListResponseData[];
}

export type TGetAddressListResponseData = {
  id: string;
  name: string;
};

export interface IGetAddressListResponse {
  status: boolean;
  message: string;
  data: TGetAddressListResponseData[];
}

export type TISavedCardListResponseData = {
  id: string;
  name: string;
};

export interface ISavedCardListResponse {
  status: boolean;
  message: string;
  data: TISavedCardListResponseData[];
}

export interface ICustomerCreateAccountPayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

export type TCustomerCreateAccountResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};
export interface ICustomerCreateAccountResponse {
  status: boolean;
  message: string;
  data: TCustomerCreateAccountResponseData[];
}

// ************* Booking Details ***********//

/**
 * This API response of get Booking Details Data on the platform
 */
export type TGetBookingDetailsResponseData = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  logo: string;
};

/**
 * This API Response of all the Get Booking Details Response on the platform
 */
export interface IGetBookingDetailsResponse {
  status: boolean;
  message: string;
  data: TGetBookingDetailsResponseData[];
}
/**
 * This API Response of all the  Get Booking Details Response Data on the platform
 */
export interface IGetBookingDetailsResponseData {
  status: boolean;
  message: string;
  data: TGetBookingDetailsResponseData;
}
/**
 * This API Payload of all the Post Booking Details Response Payload on the platform
 */
export interface IPostBookingDetailsResponsePayload {
  status: boolean;
  message: string;
  data: TGetBookingDetailsResponseData;
}
/**
 * This API response of all the Get Account Response on the platform
 */
export type ICreateAccountResponseData = {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export interface ICustomerCreateAccountResponse {
  status: boolean;
  message: string;
  data: TCustomerCreateAccountResponseData[];
}

export type ICustomerGetOrderHistoryListResponseData = {
  id: string;
  name: string;
};

export interface ICustomerGetOrderHistoryListResponse {
  status: boolean;
  message: string;
  data: ICustomerGetOrderHistoryListResponseData[];
}

export interface ICustomerCreateAddressPayload {
  fullName: string;
  email: string;
  mobile: string;
}

export type TCustomerCreateAddressResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
};

export interface ICustomerCreateAddressResponse {
  status: boolean;
  message: string;
  data: TCustomerCreateAddressResponseData[];
}

export interface ICustomerCreateSavedCardPayload {
  fullName: string;
  email: string;
  mobile: string;
}

export type TCustomerCreateSavedCardResponseData = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
};

export interface ICustomerCreateSavedCardResponse {
  status: boolean;
  message: string;
  data: TCustomerCreateSavedCardResponseData[];
}
export interface IAddVendorAccountResponse {
  status: string;
  message: string;
  data: TVendorInventoryResponseData;
}

export interface IUpdateAccountResponsePayload {
  name: string;
  photo: string;
  email: string;
  address: string;
}

/**
 * Interface representing the payload for a vendor account response.
 */
export interface IVendorAccountResponsePayload {
  payload: IVendorAccountResponsePayload;
}

export type TVendorAccountResponseData = {
  profileImage: string | StaticImageData;
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: string;
  photo: string;
  isVendorApproved: false;
  provider: null;
  providerId: null;
  authToken: null;
  refreshToken: null;
  isSocialLogin: false;
  otp: null;
  otpExpiresAt: null;
  isOtpVerified: false;
};

export interface IVendorAccountResponse {
  status: boolean;
  message: string;
  data: TVendorAccountResponseData;
}

/**
 * Interface representing the payload for updating a customer account.
 */
export interface IUpdateCustomerAccountResponsePayload {
  fullName: string;
  email: string;
  address: string;
  lastName: string;
}

/**
 * Type representing the response data structure for adding a customer account.
 */
export type TAddCustomerAccountResponseData = {
  profileImage: string;
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: string;
  photo: string;
  isVendorApproved: false;
  provider: null;
  providerId: null;
  authToken: null;
  refreshToken: null;
  isSocialLogin: false;
  otp: null;
  otpExpiresAt: null;
  isOtpVerified: false;
  message:string
};

/**
 * Interface representing the API response structure when adding a customer account.
 */
export interface IAddCustomerAccountResponse {
  status: boolean;
  message: string;
  data: TAddCustomerAccountResponseData;
}

/**
 * Interface representing the payload for updating a vendor's product list.
 */
export interface IUpdateVendorProductListResponsePayload {
  payload: IUpdateVendorProductListResponsePayload;
}

/**
 * Type representing the response data structure for adding a vendor product list.
 */
export type TAddVendorProductListResponseData = {
  profileImage: string;
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: string;
  photo: string;
  isVendorApproved: false;
  provider: null;
  providerId: null;
  authToken: null;
  refreshToken: null;
  isSocialLogin: false;
  otp: null;
  otpExpiresAt: null;
  isOtpVerified: false;
};

/**
 * Interface representing the API response structure when adding a vendor product list.
 */
export interface IAddVendorProductListResponse {
  status: boolean;
  message: string;
  data: TAddVendorProductListResponseData;
}

/**
 * This API response of all the Get Account Response on the platform
 */
export interface IGetAccountResponse {
  status: boolean;
  message: string;
  data: ICreateAccountResponseData[];
}
/**
 * This API response of all the Update Account Response on the platform
 */
export interface IUpdateAccountResponse {
  status: boolean;
  message: string;
  data: ICreateAccountResponseData;
}
/**
 * This API response of all the Vendor Recent Order List Response Data on the platform
 */

export type TVendorRecentOrderListResponseData = {
  id: string;
  orderNumber: string;
  category: string;
  name: string;
  products: string; // Product(s)
  Quantity: number;
  created_at: string;
  deliveryMethod: "Pending" | "Delivered" | "Cancelled";
  totalAmount: number;
  paymentStatus: "Paid" | "Pending" | "Failed";
  orderStatus: "PENDING" | "PROCESSING" | "ON_THE_WAY" | "COMPLETED" | string;
  status: string;
  action?: string;
  customerId: IUserdetails;
  orderItems: IOrderItem[];
};

/**
 * This API response of all the Vendor Recent Order List Response on the platform
 */
export interface IVendorRecentOrderListResponse {
  status: string;
  message: string;
  data: TVendorRecentOrderListResponseData[];
}

/**
 * This API response of all the recent order on the platform
 */
export type TgetOrderDetailResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  orderNumber: string;
  totalAmount: number;
  subtotal: number;
  orderStatus: string;
  paymentMethod: string;
  deliveryMethod: string;
  paymentStatus: string;
  message: string;
  orderDate: string;
  deliveredAt: string;
  customerId: IUserdetails;
  transactionId: string;
  orderItems: IOrderItem[];
  billingAddress: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    // city: string;
    state: string;
    postalCode: string;
    country: string;
  };
};

/**
 * This API response of all the get Order Detail Response on the platform
 */
export interface IgetOrderDetailResponse {
  status: string;
  message: string;
  data: TgetOrderDetailResponseData;
}

/**
 * This API response of address get api Response
 */
export type TCustomerAddressResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  firstName: string;
  lastName: string;
  companyName: string;
  streetAddress: string;
  country: string;
  state: string;
  email: string;
  phone: string;
  addressType: "Home" | "Office"
};

//interface for fetch address data
export interface ICustomerAddressResponse {
  length: number;
  status: string;
  message: string;
  data: TCustomerAddressResponseData[];
}

//interface for delete address data
export interface IDeleteAddressResponse {
  status: string;
  message: string;
}

//interface for add address payload
export interface ICreateAddressPayload {
  firstName: string;
  lastName: string;
  companyName: string | undefined
  streetAddress: string;
  country: string;
  state: string;
  email: string;
  phone: string;
  addressType: "Home" | "Office"; 
}

//interface for add address api response
export type ICreateAddressResponseData = {
  status: string;
  message: string;
  data: ICreateAddressPayload;
};

//interface for update address payload
export interface IUpdateAddressPayload {
  id?: string;
  firstName?: string;
  lastName?: string;
  companyName?: string | undefined
  streetAddress?: string;
  country?:string;
  state?: string;
  email?: string;
  phone?: string;
  addressType?: "Home" | "Office";
}

//interface for update address api response
export type IUpdateAddressResponseData = {
  status: string;
  message: string;
  data: IUpdateServicePayload;
};

/**
 * This API response of dashboard count get api Response
 */
export type TDashboardCountResponseData = {
  id: string;
  totalEarnings: number;
  totalProducts: number;
  totalOrders: number;
  totalSales: number;
  ongoingServices: number;
  totalServices: number;
  totalBookings: number;
  activeVendors: number;
  refundsProcessed: number;
  ordersCompleted: number;

  totalUsers: number;
  totalRevenue: number;
  activeSellers: number;
};

//interface for fetch dashboard count
export interface IDashboardCountResponse {
  length: number;
  status: string;
  message: string;
  data: TDashboardCountResponseData;
}
/**
 * This API response of all the recent order on the platform
 */

export interface TAdminGetBookingDetailsResponseData {
  id: string;
  created_at: string;
  updated_at: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  serviceName: string;
  orderDate: string;
  orderBookStatus: string;
  // status: "Accepted" | "Rejected" | "Pending" | string;
  status: "PENDING" | "PROCESSING" | "ON_THE_WAY" | "COMPLETED" | string;
  totalAmount: string;
  arrivalTime: string;
  serviceTime: string;
  subtotal: string;
  numberOfBedrooms: number;
  numberOfBathrooms: number;
  frequency: string;
  paymentMethod: string;
  note: string;
  customerZipcode: string;
  addservice: AddService;
  subservices: Subservice[];
  packages: Package[];
  orderNumber: string;
  deliveryMethod: string;
  paymentStatus: string;
  message: string;
  transactionId: string;
  deliveredAt: string;
  customerId: IUserdetails;
  orderItems: IOrderItem[];
}

export type TVendorgetOrderHistroyDetailResponseData = {
  subtotal: number;
  id: string;
  created_at: string;
  updated_at: string;
  totalAmount: number;
  orderNumber: string;
  orderStatus: string;
  deliveryMethod: string;
  paymentStatus: string;
  transactionId: string;
  paymentMethod: string;
  orderDate: string;
  message: string;
  deliveredAt: string;
  customerId: IUserdetails;
  orderItems: IOrderItem[];
};
export interface AddService {
  id: string;
  created_at: string;
  updated_at: string;
  serviceName: string;
  addServiceId: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
  vendorId: string | null;
  isDeleted: boolean;
  vendor: string;
}

export interface Package {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  rating: number;
  duration: string;
  price: string;
  priceType: string;
  image: string;
  isDeleted: boolean;
}

/**
 * This API response of all the get Order history Detail Response on the platform
 */
export interface IAdmingetBookingDetailResponse {
  status: string;
  message: string;
  data: TAdminGetBookingDetailsResponseData;
}

export interface IgetOrderhistoryDetailResponse {
  status: string;
  message: string;
  data: TAdminGetBookingDetailsResponseData[];
}
/**
 * This API response of all the delete save card on the platform
 */
export interface IDeleteSaveCardResponse {
  status: string;
  message: string;
}

export type TCustomerSaveCardResponseData = {
  id: string;
  cardHolderName: string;
  cardNumber: string;
  expiryDate: string;
  cardType: string;
  cvv: string;
};
/**
 * This API response of all the get Customer Save Card Response on the platform
 */
export interface ICustomerSaveCardResponse {
  status: boolean;
  message: string;
  data: TCustomerSaveCardResponseData[];
}

/**
 * This API response of  Data on the platform
 */
export interface ICustomerSaveCardResponseData {
  status: boolean;
  message: string;
  data: TCustomerSaveCardResponseData;
}
/**
 * This API response Payload of  Data on the platform
 */
export interface IPostCustomerSaveCardResponsePayload {
  cardHolderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardType: string;
}
/**
 * This API response of  Data on the platform
 */
export type TUserProfileResponseData = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  lastName: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: string;
  photo: string;
  isVendorApproved: string;
  provider: string;
  providerId: string;
  authToken: string;
  refreshToken: string;
  isSocialLogin: string;
  otp: string;
  otpExpiresAt: string;
  isOtpVerified: string;
};
/**
 * This API response of  Data on the platform
 */
export interface IUserProfileResponse {
  status: boolean;
  message: string;
  data: TUserProfileResponseData;
}
export interface IAddService {
  id: string;
  created_at: string;
  updated_at: string;
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
}

export type TOrderReportBookingCountResponseData = {
  orders: number;
  bookings: number;
  month: string;
};
/**
 * This API response of all the get Customer Save Card Response on the platform
 */
export interface IOrderReportBookingCountResponse {
  status: boolean;
  message: string;
  data: TOrderReportBookingCountResponseData;
}

export type TAdminVendorListResponseData = {
  id: string;
  userId: string;
  name: string;
  created_at: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  photo: string;
  status: string;
  storeName?: string;
};

/**
 * This API response of all the get Customer Save Card Response on the platform
 */
export interface IAdminVendorListResponse {
  status: boolean;
  message: string;
  data: TAdminVendorListResponseData[];
}

export type TAdminCustomerListResponseData = {
  storeName: string;
  id: string;
  name: string;
  created_at: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  photo: string;
  status: string;
};

/**
 * This API response of all the get Customer Save Card Response on the platform
 */
export interface IAdminCustomerListResponse {
  status: boolean;
  message: string;
  data: TAdminVendorListResponseData[];
}
/**
 * This API response of all the Vendor Recent Order List Response Data on the platform
 */

export interface IAdminRegistrationsListResponseData {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  image: string;
}

export interface IPackage {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  rating: number;
  duration: string;
  price: string;
  priceType: "flat" | "per_hour" | string;
  image: string;
}

//interface for get booking
export interface IGetBookingByIdResponse {
  status: string;
  message: string;
  data: TGetBookingByIdResponseData[];
}

export interface IAdminRegistrationsListResponseData {
  id: string;
  created_at: string;
  updated_at: string;
  userId: string;
  name: string;
  lastName: string;
  fullName: string;
  storeName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: "registered";
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: "vendor";
  photo: string;
  status: "inactive" | "active";
  isVendorApproved: boolean;
  provider: string;
  providerId: string;
  authToken: string;
  refreshToken: string;
  isSocialLogin: boolean;
  otp: string;
  otpExpiresAt: string;
  isOtpVerified: boolean;
}

/**
 * This API response of all the Vendor Recent Order List Response on the platform
 */
export interface IAdminRegistrationsLisResponse {
  status: string;
  message: string;
  data: IAdminRegistrationsListResponseData[];
}

interface IRefundListResponseData {
  id: string;
  reason: string;
  requestDate: string;
  status: string;
  refundMethod: string;
  receiptUrl: string;
  created_at: string;
  updated_at: string;
  customer: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    lastName: string;
    fullName: string;
    storeName: string;
    email: string;
    phoneNumber: string;
    businessType: string;
    userType: string;
    city: string;
    country: string;
    address: string;
    registrationId: string;
    businessLicense: string;
    username: string;
    role: string;
    photo: string;
    status: string;
    isVendorApproved: boolean;
    provider: string;
    providerId: string;
    authToken: string;
    refreshToken: string;
    isSocialLogin: boolean;
    otp: string;
    otpExpiresAt: string;
    isOtpVerified: boolean;
  };
  product: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
    description: string;
    sku: string;
    price: number;
    discount: number;
    tax: number;
    finalPrice: number;
    weightDimension: string;
    stockQuantity: number;
    quantity: number;
    lowStockAlert: number;
    manageStock: boolean;
    barcode: string;
    weight: number;
    length: number;
    material: string;
    color: string;
    width: number;
    height: number;
    packagingType: string;
    shippingCharges: number;
    deliveryAvailable: boolean;
    gallery: string[];
    isApproved: boolean;
    status: string;
    isFeatured: boolean;
    rating: number;
    popularTags?: string[] | null;
    isFavorite: boolean;
    brandName: string;
    type: string;
    variantPrices: string | number; // You can define this more strictly if needed
  };
}
export interface IRefundListResponse {
  status: string;
  message: string;
  data: IRefundListResponseData[];
}
export type TUploadImagesToS3Response = {
  status: string;
  message: string;
  data: string[];
};

export interface IVendor {
  id: string;
  created_at: string;
  updated_at: string;
  userId: string;
  fullName: string | null;
  storeName: string | null;
  email: string;
  phoneNumber: string;
  role: string;
  status: string;
  isVendorApproved: boolean;
}

export interface Ipackages {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  rating: number;
  duration: string;
  price: string;
  priceType: string;
  image: string;
}

export interface ISubservice {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  image: string;
  packages: Ipackages[];
}

export interface IServiceData {
  id: string;
  created_at: string;
  updated_at: string;
  serviceName: string;
  addServiceId: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
  vendorId: IVendor;
  subservices: ISubservice[];
}
export interface IServiceDetailsResponse {
  status: string;
  message: string;
  data: IServiceData;
}

//Update Booking Status Payload Interface
export type IUpdateBookingStatusPayload = {
  status: "Accepted" | "Rejected";
};

export type IUpdateBookingStatusResponseData = {
  status: string;
  message: string;
  data: [];
};
export type IUpdateBookingDeliveryStatusPayload = {
  status: "PENDING" | "PROCESSING" | "ON_THE_WAY" | "COMPLETED";
  // PENDING = "PENDING",
  // ON_THE_WAY = "ON_THE_WAY",
  // COMPLETED = "COMPLETED",
  // CANCELLED = "CANCELLED",
};

//interface for update booking status api response
export type IUpdateBookingDeliveryStatusResponseData = {
  status: string;
  message: string;
  data: [];
};
export type IUpdateOrderDeliveryStatusPayload = {
  status: "PENDING" | "PROCESSING" | "ON_THE_WAY" | "COMPLETED";
};

//interface for update booking status api response
export type IUpdateOrderDeliveryStatusResponseData = {
  status: string;
  message: string;
  data: [];
};

//interface for update booking status api response

export interface IAddService {
  id: string;
  created_at: string;
  updated_at: string;
  serviceName: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
}

export interface ISubService {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  image: string;
}
export type TGetBookingByIdResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  serviceName: string;
  orderDate: string;
  status: string;
  totalAmount: number;
  arrivalTime: string;
  serviceTime: string;
  subtotal: string;
  numberOfBedrooms: number;
  numberOfBathrooms: number;
  frequency: string;
  paymentMethod: string;
  note: string;
  addservice: IAddService;
  subservices: ISubService[];
  packages: IPackage[];
  orderNumber: string;
  orderStatus: string;
  deliveryMethod: string;
  paymentStatus: string;
  message: string;
  deliveredAt: string;
  customerId: IUserdetails;
  orderItems: IOrderItem[];
};

export interface IPackage {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  rating: number;
  duration: string;
  price: string;
  priceType: "flat" | "per_hour" | string;
  image: string;
}

//interface for get booking
export interface IAddVendorUserResponse {
  status: boolean;
  message: string;
  data: TAddVendorUserResponseData[];
}

export interface TAddVendorUserResponseData {
  status: boolean;
  message: string;
}

/**
 * This API response of  Data on the platform
 */
export interface IAddVendorUserResponseData {
  status: boolean;
  message: string;
  data: TAddVendorUserResponseData[];
}
/**
 * This API response Payload of  Data on the platform
 */
export interface IPostAddCustomerUserResponsePayload {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
  photo?: string;
  status?: string;
  password?: string;
}
export interface IPostAddVendorUserResponsePayload {
  fullName?: string;
  storeName?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
  photo?: string;
  status?: string;
  password?: string;
  confirmPassword?: string;
  name?: string;
}

export interface IDeleteVendorListResponse {
  status: string;
  message: string;
}

/**
 * Interface representing the payload for updating a vendor's product list.
 */
export interface IUpdateVendorCustomerListResponseListIdWithPayload {
  payload: TAddVendorCustomerListResponseData;
  id: string;
}

/**
 * Type representing the response data structure for adding a vendor product list.
 */
export type TAddVendorCustomerListResponseData = {
  fullName?: string;
  storeName?: string;
  email?: string;
  phoneNumber?: string;
  address?: string;
  photo?: string;
  status?: string;
};

/**
 * Interface representing the API response structure when adding a vendor product list.
 */
export interface IAddVendorCustomerListResponse {
  status: string;
  message: string;
  data: TAddVendorCustomerListResponseData;
}
//common post api response interface
export interface ICommonApiResponse {
  status: string;
  message: string;
  data: ICommonApiResponse;
}

//send mail payload
export interface ISendMailPayload {
  email: string;
}

//verify otp
export interface IVerifyOtpPayload {
  email: string;
  otp: string;
}

//reset password payload
export interface IResetPasswordPayload {
  email: string;
  newPassword: string;
  passwordConfirm: string;
}
export interface IDeleteOrderResponse {
  status: string;
  message: string;
}
export interface IAdminChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}
export type TVendorGetListResponseData = {
  id: string;
  userId: string;
  name: string;
  created_at: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  photo: string;
  status: string;
  storeName?: string;
};

export interface IVendorGetListResponse {
  status: boolean;
  message: string;
  data: TVendorGetListResponseData[];
}

export type TAdminAddUserResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  userId: string;
  name: string;
  lastName: string;
  fullName: string;
  storeName: string;
  email: string;
  phoneNumber: string;
  businessType: string;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string;
  businessLicense: string;
  username: string;
  role: string;
  photo: string;
  status: string;
  isVendorApproved: boolean;
  provider: null;
  providerId: null;
  authToken: null;
  refreshToken: null;
  isSocialLogin: boolean;
  otp: null;
  otpExpiresAt: null;
  isOtpVerified: string;
};

export interface IAddAdminUserResponse {
  status: string;
  message: string;
  data: TAdminAddUserResponseData;
}

export interface IVendorDeleteProductResponse {
  status: string;
  message: string;
}

export interface IUpdateVendorProductResponsePayload {
  id: string;
  payload: ProductFormData;
}

export interface IAddVendorProductResponse {
  status: boolean;
  message: string;
  data: TAddVendorProductResponseData;
}

export type TAddVendorProductResponseData = {
  gallery: string[];
  name: string;
  categoryId: string;
  subcategoryId: string;
  brandId: string;
  sku: string;
  description: string;
  price: number;
  discount: string;
  tax: number;
  finalPrice: number;
  stockQuantity: number;
  lowStockAlert: number;
  manageStock: boolean;
  barcode: string;
  weightDimension: string;
  packagingType: string;
  shippingCharges: number;
  deliveryAvailable: boolean;
};
export interface IAdminChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export interface IAddToCartResponsePayload {
  userId: string;
  productId: string;
  quantity: number;
  action: string;
}

export type TCartItemResponseData = {
  categoryId: string;
  subcategoryId: string;
  profileImage: string;
  address: string;
  email: string;
  name: string;
  id: string;
  productId: string;
  productName: string;
  updated_at: string;
  supplier: string;
  stockQuantity: number;
  unitPrice: number;
  totalValue: number;
  status: string;
  message: string;
  category: {
    toLowerCase(): unknown;
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };
  subcategory: {
    id: string;
    created_at: string;
    updated_at: string;
    name: string;
  };
};

export interface ICartItemResponse {
  status: string;
  message: string;
  data: TCartItemResponseData;
}

export interface ICartResponse {
  status: boolean;
  message: string;
  data: ICart;
}
export interface ICart {
  cart: TCart[];
}

export type TCart = {
  id: string;
  productName: string;
  productId: string;
  price: number;
  quantity: number;
  subtotal: number;
  image: string;
};

export interface ISupportMessageResponsePayload {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

// export type TSupportMessageResponseData = {
//   categoryId: string;
//   subcategoryId: string;
//   profileImage: string;
//   address: string;
//   email: string;
//   name: string;
//   id: string;
//   productId: string;
//   productName: string;
//   updated_at: string;
//   supplier: string;
//   stockQuantity: number;
//   unitPrice: number;
//   totalValue: number;
//   status: string;
//   message: string;
//   category: {
//     toLowerCase(): unknown;
//     id: string;
//     created_at: string;
//     updated_at: string;
//     name: string;
//   };
//   subcategory: {
//     id: string;
//     created_at: string;
//     updated_at: string;
//     name: string;
//   };
// };
export interface ISupportMessageResponse {
  status: string;
  message: string;
  data: TSupportMessageResponseData[];
}

export type TSupportMessageResponseData = {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
};

export type ServicesList = {
  id: string;
  created_at: string;
  updated_at: string;
  serviceName: string;
  addServiceId: string;
  subCategory: boolean;
  imageUrl: string;
  status: string;
  vendorId?: string;
  subservices: Subservice[];
};
export interface Subservice {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  image: string;
  packages: Package[];
  isDeleted: boolean;
}

export interface Package {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  rating: number;
  duration: string;
  price: string;
  priceType: string;
  image: string;
}

/**
 * This API response of all the category on the platform
 */
export interface IServicesListResponse {
  status: boolean;
  message: string;

  data: ServicesList[];
}

/**
 * This API response of all the category on the platform
 */

export interface ICreateBookingPayload {
  customerZipcode: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  serviceName: string;
  image: string;
  orderDate: string;
  arrivalTime: string;
  serviceTime: string;
  numberOfBedrooms: number;
  numberOfBathrooms: number;
  frequency: string;
  note?: string;
  status: string;
  totalAmount: number;
  subtotal: number;
  paymentMethod: "COD" | "DEBIT_CARD" | "STRIPE" | string;
  subservices: string[];
  packages: string[];
  addServiceId?: string;
  orderId?: string;
}

//interface for add address api response
export type ICreateBookingResponseData = {
  status: string;
  message: string;
  data: ICreateBookingPayload;
};
// category interfaces.......................

//POST Category
export interface ICreateCategoryPayload {
  name: string;
}

export interface ICreateCategoryResponse {
  status: string;
  message: string;
  data: ICreateCategoryPayload;
}

// get by id Category

export interface ICreateCategoryDetailList {
  id: string;
  name: string;
  created_at: Date;
  updated_at: Date;
}

export interface ICreateCategoryDetailResponse {
  status: boolean;
  message: string;
  success: true;
  data: ICreateCategoryDetailList;
}

// update category

export interface IUpdateCategoryPayload {
  id: string;
  payload: ICreateCategoryPayload;
}

export interface IUpdateCategoryResponse {
  status: string;
  message: string;
  data: IUpdateCategoryPayload;
}

// delete category
export interface IDeleteCategoryResponse {
  status: string;
  message: string;
}

// Sub Categories...................

// POST Sub category
export interface ICreateSubCategoryPayload {
  name: string;
  categoryId: string;
}

export interface ICreateSubCategoryResponse {
  status: string;
  message: string;
  data: ICreateSubCategoryPayload;
}

// update sub category

export interface IUpdateSubCategoryPayload {
  id: string;
  payload: ICreateSubCategoryPayload;
}

export interface IUpdateSubCategoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: IUpdateSubCategoryPayload;
}

// delete sub category
export interface IDeleteSubCategoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: ICreateSubCategoryPayload;
}

//interface for update vendor and user
export interface IVendorUserUpdatePayload {
  fullName: string;
  storeName: string;
  email: string;
  phoneNumber: string;
  address: string;
  photo: string;
  status: string;
  password: string;
  confirmPassword?: string;
  name: string;
}

export interface IVendorUserUpdateData {
  id: string;
  created_at: string;
  updated_at: string;
  userId: string | null;
  name: string | null;
  lastName: string | null;
  fullName: string;
  storeName?: string | null;
  email: string;
  phoneNumber: string;
  businessType: string | null;
  userType: string;
  city: string | null;
  country: string | null;
  address: string;
  registrationId: string | null;
  businessLicense: string | null;
  username: string | null;
  role: string;
  photo: string;
  status: string;
  isVendorApproved: boolean;
  provider: string | null;
  providerId: string | null;
  authToken: string | null;
  refreshToken: string | null;
  isSocialLogin: boolean;
  otp: string | null;
  otpExpiresAt: string | null;
  isOtpVerified: boolean;
}

export interface IVendorUserUpdateApiResponse {
  status: string; // "success" or "error"
  message: string;
  data: IVendorUserUpdateData;
}
export interface IUpdateOrderVendorPayload {
  orderId: string;
  vendorId: string;
}

export interface IUpdateOrderVendorResponse {
  message: string;
  success: true;
  data: IUpdateOrderVendorPayload;
}
export interface IUpdateVendorPayload {
  bookingId: string;
  vendorId: string;
}

export interface IUpdateVendorResponse {
  message: string;
  success: true;
  data: IUpdateVendorPayload;
}

export interface IWishListGetResponseData {
  id: string;
  created_at?: string;
  updated_at?: string;
  product: {
    id?: string;
    created_at: string;
    updated_at: string;
    productId: string;
    name: string;
    description?: string;
    sku: string;
    price: number;
    discount: number;
    tax?: number;
    finalPrice: number;
    weightDimension?: string;
    stockQuantity: number;
    quantity: number;
    lowStockAlert?: number;
    manageStock?: boolean;
    barcode?: string;
    weight?: number;
    length?: number;
    material?: string;
    color?: string;
    width?: number;
    height?: number;
    packagingType?: string;
    shippingCharges?: number;
    deliveryAvailable?: boolean;
    gallery: string[];
    isApproved?: boolean;
    status?: string;
    isFeatured?: boolean;
    rating: number;
    popularTags?: string[] | null;
    isFavorite: boolean;
    brandName?: string;
    type?: string;
    variantPrices?: number | string;
    size?: string;
    limitedEditionConfig?: unknown;
  };
}

export interface IWishListGetResponse {
  status: boolean;
  message: string;
  data: IWishListGetResponseData[];
}

interface IOrderItems {
  quantity: number;
  price: number;
  productId: string;
  vendorId: string;
}
export interface ICreateBillingPayload {
  id?: string;
  customerId: string;
  paymentMethod: "COD" | "STRIPE" | string;
  deliveryMethod: "STANDARD" | "EXPRESS" | string;
  billingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    // city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  orderNumber?: string;
  orderNote: string;
  orderItems: IOrderItems[];
}

//interface for add address api response
export type ICreateBillingResponseData = {
  status: string;
  message: string;
  data: ICreateBillingPayload;
};

export interface IUpdateVendorSreviceResponsePayload {
  id: string;
  payload: ICreateServicesPayload;
}
export type IUpdateVendorServiceResponseData = {
  status: string;
  message: string;
  data: ICreateServicesPayload;
};

export interface ICustomerRefundResponsePayload {
  id?: string;
  customerId: string;
  productId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  subtotal: number;
  // discountAmount: number;
  shippingCharges: number;
  totalRefundAmount: number;
  reason: string;
  additionalComments: string;
  preferredResolution: string;
  refundMethod: string;
  // receiptUrl: string;
  imageUrls: string[];
  customerEmail: string;
  customerPhoneNumber: string;
  billingAddress: string;
  shippingAddress: string;
  paymentMethod: string;
  orderPlacedDate: string;
  requestDate?: string;
}

//interface for add address api response
export type TCustomerRefundResponseData = {
  status: string;
  message: string;
  data: ICustomerRefundResponsePayload;
};

export interface IMyRefundListResponse {
  status: boolean;
  message: string;
  data: TCustomerGetRefundDetailsResponseData;
}

export interface TCustomerGetRefundDetailsResponseData {
  id: string;
  created_at: string;
  updated_at: string;
  orderId: string;
  productName: string;
  quantity: number;
  pricePerUnit: number;
  subtotal: number;
  discountAmount: number;
  shippingCharges: number;
  totalRefundAmount: number;
  reason: string;
  additionalComments: string;
  preferredResolution: "Refund" | "Replacement";
  requestDate: string;
  status: "Pending" | "Approved" | "Rejected" | string;
  refundMethod: "Original Payment Method" | "Store Credit" | string;
  receiptUrl: string;
  imageUrls: string[];
  customerEmail: string;
  customerPhoneNumber: string;
  billingAddress: string;
  shippingAddress: string;
  paymentMethod: string;
  orderPlacedDate: string;
  customer: Customer;
  transactionId: string;
  trackingNumber: string;
  sellerName: string;
  product: Product;
  order: Order;
}

export interface Customer {
  id: string;
  created_at: string;
  updated_at: string;
  userId: string | null;
  name: string;
  lastName: string | null;
  fullName: string | null;
  storeName: string | null;
  email: string;
  phoneNumber: string;
  businessType: string | null;
  userType: string;
  city: string;
  country: string;
  address: string;
  registrationId: string | null;
  businessLicense: string | null;
  username: string;
  role: string;
  photo: string;
  status: string;
  isVendorApproved: boolean;
  provider: string | null;
  providerId: string | null;
  authToken: string | null;
  refreshToken: string | null;
  isSocialLogin: boolean;
  otp: string | null;
  otpExpiresAt: string | null;
  isOtpVerified: boolean;
}

export interface Product {
  id: string;
  created_at: string;
  updated_at: string;
  productId: string | null;
  name: string;
  description: string;
  sku: string | null;
  price: number;
  discount: number | null;
  tax: number | null;
  finalPrice: number | null;
  weightDimension: string | null;
  stockQuantity: number | null;
  quantity: number | null;
  lowStockAlert: number | null;
  manageStock: boolean;
  barcode: string | null;
  weight: number | null;
  length: number | null;
  material: string | null;
  color: string | null;
  width: number | null;
  height: number | null;
  packagingType: string | null;
  shippingCharges: number | null;
  deliveryAvailable: boolean;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags?: string[] | null;
  isFavorite: boolean;
  brandName: string | null;
  type: string | null;
  variantPrices: string; // define this more precisely if known
  size: string | null;
}

export interface Order {
  id: string;
  created_at: string;
  updated_at: string;
  orderNumber: string;
  totalAmount: number | null;
  orderStatus: string;
  paymentMethod: string;
  deliveryMethod: string;
  paymentStatus: string;
  message: string | null;
  orderDate: string;
  deliveredAt: string | null;
  paymentIntentId: string | null;
  orderNote: string | null;
  billingAddress: string; // define if needed
}

//notification types
// Notification metadata
export interface INotificationMetadata {
  status: string;
  orderNumber: string;
  customerName: string | null;
  date?: string;
  bookingId?: string;
}

// Notification object
export interface INotification {
  id: string;
  created_at: string;
  updated_at: string;
  type: string;
  status: "unread" | "read";
  title: string;
  message: string;
  link: string;
  metadata: INotificationMetadata;
  userId: string;
}

// Full API response format
export interface INotificationsResponse {
  status: "success" | "error";
  data: INotification[];
}

//interface for stripe payment API
// Enums for allowed values
export enum EPaymentMethod {
  STRIPE = "STRIPE",
  RAZORPAY = "RAZORPAY",
}

export enum EDeliveryMethod {
  STANDARD = "STANDARD",
  EXPRESS = "EXPRESS",
}

// Payload Interface
export interface ICreatePaymentPayload {
  items: {
    price: number;
    quantity: number;
    name: string;
    description: string;
  }[];
  metadata: {
    userId: string;
    paymentMethod: EPaymentMethod;
    deliveryMethod: EDeliveryMethod;
    message?: string;
    customerEmail?: string;
  };
  successUrl?: string;
  cancelUrl?: string;
}

// API Response Interface
export interface ICreatePaymentResponseData {
  success: boolean;
  sessionId: string;
  url: string;
}
export type IUpdateRegistrationStatusResponseData = {
  status: string;
  message: string;
  data: [];
};

export type IUpdateRegistrationStatusPayload = {
  status: "active" | "inactive";
};

export interface ICancelOrderResponse {
  status: string;
  message: string;
}

//interface for limited edition payload
export interface IDiscountDataPayload {
  name?: string;
  discount?: number;
  startDate?: string;
  endDate?: string;
  status?: boolean;
  time?: string;
  image?: string;
  title?: string | null;
  subtitle?: string | null;
  description?: string | null;
  offerCategory?: string | null;
}

//interface for limited edition offer  response
export interface IDiscountDataResponseData {
  status: string;
  message: string;
  data: IDiscountDataPayload;
}

export interface IRegisterCleanerRequestPayload {
  fullName: string;
  email: string;
  phoneNumber?: string;
  address: string;
  password?: string;
  confirmPassword?: string;
}

export interface IRegisterVendorRequestPayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  username: string;
  password: string;
  confirmPassword: string;
  accountNumber: string;
  iban: string;
  bankAddress: string;
  swiftCode: string;
  recipientName: string;
  businessName: string;
  businessEmail: string;
  businessAddress: string;
  registrationId: string;
  businessLicense: string;
  city: string;
  country: string;
  role: string;
  agreeTermsAndCondition: boolean;
}

export type TRegisterRequestPayload =
  | IRegisterCleanerRequestPayload
  | IRegisterVendorRequestPayload;
export interface IRegisterError {
  success: string;
  errorData: string;
}
export interface IRegisterResponseData {
  status: string;
  message: string;
}
export interface IRegisterResponse {
  success: string;
  message: string;
  data: IRegisterResponseData;
}
export type TNewRegistrationCountResponseData = {
  date: string;
  count: number;
};

//interface for fetch dashboard count
export interface INewRegistrationCountResponse {
  status: string;
  message: string;
  data: TNewRegistrationCountResponseData[];
}

export type TTotalRevenueCountResponseData = {
  month: string;
  buyer: number;
  seller: number;
  totalRevenue: number;
};

//interface for fetch dashboard count
export interface ITotalRevenueCountResponse {
  status: string;
  message: string;

  data: TTotalRevenueCountResponseData[];
}

export type TReportBookingCountResponseData = {
  orders: number;
  bookings: number;
};

//interface for fetch dashboard count
export interface IReportBookingCountResponse {
  status: string;
  message: string;
  data: TReportBookingCountResponseData;
}

export type TSupportResponseData = {
  id: string;
  created_at: string;
  updated_at: string;
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
  status: string;
  userType?: string;
  supportId?: string;
  vendorId?: string;
};

//interface for fetch dashboard count
export interface ISupportResponse {
  success: boolean;
  message: string;
  data: TSupportResponseData[];
}

export interface IDeleteSupportResponse {
  status: string;
  message: string;
}

export interface ISupportListResponse {
  status: boolean;
  message: string;
  data: TadminGetSupportDetailsResponseData;
}

export interface TadminGetSupportDetailsResponseData {
  id: string;
  created_at: string;
  updated_at: string;
  fullName: string | null;
  email: string | null;
  mobile: string | null;
  subject: string | null;
  message: string;
  status: "Pending" | "Accepted" | "Rejected";
}

export interface IDownloadInvoiceResponseData {
  success: boolean;
  message: string;
  data: IInvoice;
}

export interface IInvoice {
  id: string;
  created_at: string;
  updated_at: string;
  invoiceNumber: string;
  issueDate: string;
  totalAmount: number;
  status: string;
  pdfPath: string;
}

export interface ICreateDownloadInvoiceResponseData {
  success: boolean;
  message: string;
  data: IInvoice;
}

export interface ICreateInvoice {
  id: string;
  created_at: string;
  updated_at: string;
  invoiceNumber: string;
  issueDate: string;
  totalAmount: number;
  status: string;
  pdfPath: string;
}

export interface IUpdateProductSearchPayload {
  id: string;
  created_at: string;
  updated_at: string;
  productId: string | null;
  name: string;
  description: string;
  sku: string | null;
  price: number;
  discount: number | null;
  tax: number | null;
  finalPrice: number | null;
  weightDimension: string | null;
  stockQuantity: number | null;
  quantity: number | null;
  lowStockAlert: number | null;
  manageStock: boolean;
  barcode: string | null;
  weight: number | null;
  length: number | null;
  material: string | null;
  color: string | null;
  width: number | null;
  height: number | null;
  packagingType: string | null;
  shippingCharges: number | null;
  deliveryAvailable: boolean;
  gallery: string[];
  isApproved: boolean;
  status: string;
  isFeatured: boolean;
  rating: number;
  popularTags?: string[] | null;
  isFavorite: boolean;
  brandName: string | null;
  type: string | null;
  variantPrices: string;
  size: string | null;
  limitedEditionConfig: string;
  category: {
    id: string;
    created_at: string;
    updated_at: string;
    categoryId: string | null;
    name: string;
  };
  subcategory: {
    id: string;
    created_at: string;
    updated_at: string;
    subCategoryId: string | null;
    name: string;
  };
}

export interface IProductSearchFilterResponse {
  success: boolean;
  message: string;
  data: IUpdateProductSearchPayload;
}

export type IUpdateRefundStatusResponseData = {
  status: string;
  message: string;
  data: [];
};
export type IUpdateRefundStatusPayload = {
  status: "Approved" | "Pending" | "Rejected";
};

export type IUpdateSupportStatusResponseData = {
  status: string;
  message: string;
  data: [];
};
export type IUpdateSupportStatusPayload = {
  status: "Approved" | "Pending" | "Rejected";
};
export type IPopularTagResponseData = {
  id: string;
  name: string;
};

/**
 * This API response of all the category on the platform
 */
export interface IPopularTagResponse {
  status: boolean;
  message: string;
  data: IPopularTagResponseData[];
}
