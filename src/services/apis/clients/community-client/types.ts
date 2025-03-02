// import { StaticImageData } from "next/image";

import { StaticImageData } from "next/image";

/**
 * Sample format to be passed to the login form
 */
export interface ILoginPayload {
  email: string;
  password: string;
}

export type TCategory = {
  id: string;
  name: string;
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

export interface IWishListResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
}
export type TServices = {
  price: number;
  rating: number;
  description: string;
  title: string;
  id: string;
  name: string;
  image: StaticImageData;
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
  name: string;
  image: string;
};
/**
 *
 * This API response of all the category on the platform
 */
export interface IOfferResponse {
  status: boolean;
  message: string;
  success: true;
  data: TOfferProduct[];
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
    productQuantity?:number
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

